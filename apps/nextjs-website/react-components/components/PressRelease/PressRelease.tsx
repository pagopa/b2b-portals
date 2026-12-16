import React, { ComponentProps, useState } from 'react';
import {
  Box,
  Typography,
  Link,
  Stack,
  Button,
  Snackbar,
  useTheme,
  Slide,
  SnackbarProps,
  useMediaQuery,
} from '@mui/material';
import {
  TextColor,
  BackgroundColor,
  ExtraTextColor,
  TextAlternativeColor,
} from '../common/Common.helpers';
import { PressReleaseProps } from '@react-components/types';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import shareIcon from '@react-components/assets/icons/share.svg';
import linkIcon from '@react-components/assets/icons/link.svg';
import Image from 'next/image';
import CardsItem from '../Cards/CardsItem';
import { resolveThemeVariant } from '../../theme';
import { renderVideo } from './PressRelease.helpers';

type SlideTransitionProps = ComponentProps<
  NonNullable<SnackbarProps['TransitionComponent']>
>;

const SlideTransition = ({ appear = true, ...props }: SlideTransitionProps) => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));

  return (
    <Slide {...props} appear={appear} direction={isMobile ? 'right' : 'left'} />
  );
};

const PressRelease = (props: PressReleaseProps) => {
  const {
    date,
    title,
    subtitle,
    body,
    sectionID,
    backlink,
    metadata,
    media,
    paragraphs,
    themeVariant,
    theme,
  } = props;
  const textColor = TextColor(theme, themeVariant);
  const eyeletColor = ExtraTextColor(theme, themeVariant);
  const backgroundColor = BackgroundColor(theme, themeVariant);
  const backlinkColor = TextAlternativeColor(theme, themeVariant);
  const { palette } = useTheme();
  const richTextLinkHoverColor = resolveThemeVariant<string>(
    'richTextLinkHoverColor',
    themeVariant,
    { palette, theme },
  );
  const floatingTooltipBackgroundColor = resolveThemeVariant<string>(
    'floatingTooltipBackgroundColor',
    themeVariant,
    { palette, theme },
  );
  const floatingTooltipColor = resolveThemeVariant<string>(
    'floatingTooltipColor',
    themeVariant,
    { palette, theme },
  );
  const [copyLinkSnackBarOpen, setCopyLinkSnackBarOpen] = useState(false);
  const [error, setError] = useState(false);
  const [errorMedia, setErrorMedia] = useState(false);

  const ShareLink = () => {
    if (navigator.share) {
      navigator.share({
        title,
        url: window.location.href,
      });
    }
  };

  const CopyLink = async () => {
    if (navigator.clipboard) {
      await navigator.clipboard.writeText(window.location.href);
      setCopyLinkSnackBarOpen(true);
    }
  };

  return (
    <Box
      component='section'
      {...(sectionID && { id: sectionID })}
      sx={{
        overflowX: 'clip',
      }}
    >
      <Box
        sx={{
          width: '100%',
          maxWidth: '1800px',
          bgcolor: backgroundColor,
          color: textColor,
          py: { xs: 6, md: 10 },
          px: { xs: 4, md: 15 },
          mx: 'auto',
        }}
      >
        {backlink && (
          <Stack direction='row' alignItems='center' spacing={1} sx={{ mb: 4 }}>
            <ArrowBackIcon sx={{ color: backlinkColor }} />
            <Link
              href={backlink.href}
              color={backlinkColor}
              underline='none'
              fontWeight='bold'
              fontSize='16px'
              {...(backlink.ariaLabel && { 'aria-label': backlink.ariaLabel })}
            >
              {backlink.label}
            </Link>
          </Stack>
        )}
        <Typography
          variant='overline'
          component='div'
          sx={{
            color: eyeletColor,
            fontSize: { xs: '16px', md: '16px' },
            fontWeight: 400,
          }}
        >
          {date}
        </Typography>
        <Typography
          variant='h1'
          sx={{ color: textColor, mt: 2 }}
          width={{ xs: '100%', md: '75%' }}
        >
          {title}
        </Typography>
        {subtitle && (
          <Typography
            variant='h6'
            component='h3'
            sx={{
              fontSize: { xs: '22px', md: '24px' },
              mt: 2,
              color: textColor,
            }}
            width={{ xs: '100%', md: '75%' }}
          >
            {subtitle}
          </Typography>
        )}
        <Typography
          component='div'
          variant='body1'
          sx={{
            mt: 1,
            color: textColor,
            '& a': {
              color: textColor,
              textDecoration: 'underline',
              '&:hover': {
                color: richTextLinkHoverColor,
                textDecoration: 'underline',
              },
            },
          }}
          width={{ xs: '100%', md: '75%' }}
        >
          {body}
        </Typography>

        {metadata && (
          <Stack
            direction={{ xs: 'column', md: 'row' }}
            alignItems={{ xs: 'left', md: 'center' }}
            justifyContent='space-between'
            mt={5}
            gap={1}
            sx={{ position: 'relative' }}
          >
            {metadata.readingTime && (
              <Typography>
                {metadata.labels.readingTime}
                <strong>{metadata.readingTime}</strong>
              </Typography>
            )}
            <Stack
              direction='row'
              alignItems='center'
              sx={{
                position: { xs: 'static', md: 'relative' },
              }}
            >
              <Button
                sx={{
                  paddingInline: '0',
                  height: '24px',
                  color: backlinkColor,
                  '&:hover': {
                    color: richTextLinkHoverColor,
                  },
                }}
                onClick={ShareLink}
                endIcon={
                  <Image
                    src={shareIcon}
                    alt={metadata.labels.shareLink}
                    width={24}
                    height={24}
                  />
                }
              >
                {metadata.labels.shareLink}
              </Button>
              <Box
                width='1px'
                height='24px'
                sx={{ backgroundColor: '#C5C7C9', marginInline: '8px' }}
              />
              <Button
                sx={{
                  paddingInline: '0',
                  height: '24px',
                  color: backlinkColor,
                  '&:hover': {
                    color: richTextLinkHoverColor,
                  },
                }}
                onClick={CopyLink}
                endIcon={
                  <Image
                    src={linkIcon}
                    alt={metadata.labels.copyLink}
                    width={24}
                    height={24}
                  />
                }
              >
                {metadata.labels.copyLink}
              </Button>
              <Snackbar
                open={copyLinkSnackBarOpen}
                autoHideDuration={5000}
                onClose={() => setCopyLinkSnackBarOpen(false)}
                message={metadata.labels.linkCopied}
                anchorOrigin={{
                  vertical: 'bottom',
                  horizontal: 'center',
                }}
                TransitionComponent={SlideTransition}
                transitionDuration={300}
                sx={{
                  position: 'absolute',
                  width: 'max-content',
                  transform: { xs: 'none', sm: 'none' },
                  left: { xs: 0, sm: 0, md: 'auto' },
                  bottom: 24,
                  right: { xs: 'auto', sm: 'auto', md: 0 },
                }}
                ContentProps={{
                  sx: {
                    backgroundColor: floatingTooltipBackgroundColor,
                    color: floatingTooltipColor,
                    '& .MuiSnackbarContent-message': {
                      fontSize: '18px',
                    },
                    fontWeight: 600,
                    marginBottom: 2,
                    minWidth: { sm: 'auto' },
                  },
                }}
              />
            </Stack>
          </Stack>
        )}

        {media && (
          <>
            {media.type === 'image' ? (
              <img
                src={media.src}
                srcSet={media.srcSet}
                sizes={media.sizes}
                alt={media.alt ?? ''}
                style={{
                  width: '100%',
                  maxHeight: '420px',
                  objectFit: 'cover',
                  borderRadius: '24px',
                  marginTop: '40px',
                }}
              />
            ) : (
              renderVideo({
                error: errorMedia,
                setError: setErrorMedia,
                src: media.src,
                fallback: 'Video failed to load',
              })
            )}
          </>
        )}

        {paragraphs &&
          paragraphs.map((paragraph, index) => (
            <Stack mt={5} key={`paragraph_${index}`}>
              {paragraph.title && (
                <Typography
                  variant='h3'
                  component='h2'
                  sx={{ color: textColor }}
                  width={{ xs: '100%', md: '75%' }}
                >
                  {paragraph.title}
                </Typography>
              )}

              {paragraph.body && (
                <Typography
                  component='div'
                  variant='body1'
                  sx={{
                    mt: 1,
                    color: textColor,
                    '& a': {
                      color: textColor,
                      textDecoration: 'underline',
                      '&:hover': {
                        color: richTextLinkHoverColor,
                        textDecoration: 'underline',
                      },
                    },
                  }}
                  width={{ xs: '100%', md: '75%' }}
                >
                  {paragraph.body}
                </Typography>
              )}
              {paragraph.videoURL &&
                renderVideo({
                  error,
                  setError,
                  src: paragraph.videoURL,
                })}
              {paragraph.cards &&
                paragraph.cards.map((card, i) => (
                  <CardsItem
                    key={`${card.title}-${i}`}
                    {...card}
                    textAlign='left'
                    masonry={true}
                    themeVariant={themeVariant}
                    alignLinkIconLeft
                    sx={{ marginTop: paragraph.body ? '22px' : '40px' }}
                  />
                ))}
            </Stack>
          ))}
      </Box>
    </Box>
  );
};

export default PressRelease;
