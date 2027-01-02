# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 40,191、ページの関数の一番上の関数 1,847、共有の変数（let）119。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 25129 | 786 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 33636 | 752 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 32631 | 708 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 26564 | 534 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5969 | 270 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| buildConverter | 34561 | 260 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| simpleTool | 30253 | 252 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| modelOverlay | 24873 | 251 | 3D plot | 0310-3d-plot-3.js |
| openSections | 28019 | 247 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| openPlot | 15153 | 213 | sliders (1.15.0) | 0190-sliders.js |
| openSettings | 37496 | 209 | settings | 0520-settings.js |
| curveSolidShape | 18579 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 27234 | 202 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 23958 | 196 | 3D plot | 0310-3d-plot-3.js |
| openWhole | 9978 | 189 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 21262 | 189 | 3D plot | 0290-3d-plot-1.js |
| openPhysicsTool | 35721 | 189 | tools | 0480-tools-1.js |
| surfacePaint | 22951 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 22034 | 172 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 18802 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| applyHistEdit | 12523 | 161 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| liquidMesh | 23750 | 161 | 3D plot | 0300-3d-plot-2.js |
| notePasteRead | 32224 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 28460 | 154 | user definitions | 0380-user-definitions.js |
| buildVolume3d | 19366 | 146 | volume (3D graph) | 0260-volume.js |
| PHYS | 35412 | 146 | tools | 0480-tools-1.js |
| revShells | 18058 | 145 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| buildRevolution | 18322 | 143 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| casTry | 5267 | 142 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| setupPlotGestures | 15873 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 12693 | 20 | 18 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| editTarget | 2895 | 17 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| histPinned | 1908 | 7 | 9 | addToolLine, commitWork, keepResultLine, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| histNo | 1729 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 11719 | 39 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1915 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2428 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| ratesTime | 28641 | 5 | 3 | autoUpdateRates, openRates, tryEngine |
| olderLeft | 9098 | 4 | 3 | commitWork, drawOlder, renderHistory |
| selLast | 28784 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 32503 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1912 | 64 | 2 | keepLine, releaseKept |
| histSel | 1889 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1917 | 8 | 2 | liveCell, liveCellOff |
| page | 2193 | 8 | 2 | setPage, settingsChanged |
| sugData | 13884 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1891 | 5 | 2 | memAdd, memOp |
| backupTip | 39714 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1889 | 4 | 2 | closeNews, showNews |
| fromBand | 1918 | 4 | 2 | hideFromBand, showFromBand |
| committing | 5891 | 4 | 2 | commit, commitWork |
| stopping | 5891 | 4 | 2 | commit, commitWork |
| ansLater | 584 | 3 | 2 | ansAgain, ansBack |
| skinTip | 39779 | 3 | 2 | closeSkinTip, maybeSkinTip |
| toastTimer | 352 | 2 | 2 | hideToast, toast |
| liveComposing | 1917 | 2 | 2 | liveCell, liveCellOff |
| refitT | 917 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 1003 | 1 | 2 | openSettings, saveSettings |
| previewAgain | 3708 | 1 | 2 | runPreview, stopPreview |
| commitWaiting | 5891 | 1 | 2 | commitWork, tryEngine |
| nextOpts | 13205 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 13884 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 38397 | 1 | 2 | clearHistImport, importHistory |
| savingWhat | 39019 | 1 | 2 | fileSaved, saveText |
| S | 966 | 80 | 1 | openSettings |
| NF | 1035 | 46 | 1 | applyNumFmt |
| commaMode | 1035 | 32 | 1 | applyNumFmt |
| engineReady | 3708 | 13 | 1 | tryEngine |
| ansNos | 1747 | 10 | 1 | setAnsNos |
| PRO | 1287 | 6 | 1 | proChanged |
| dualKeys | 2428 | 6 | 1 | applyDualKeys |
| rpnKeys | 2381 | 5 | 1 | buildKeypad |
| digitsSeen | 29662 | 4 | 1 | digitsMark |
| histQuery | 1889 | 3 | 1 | closeHistSearch |
| histReveal | 1921 | 3 | 1 | revealHistLine |
| histTouching | 1931 | 3 | 1 | histTouchEnd |
| pinch | 2042 | 3 | 1 | bindPinch |
| engineName | 37909 | 3 | 1 | tryEngine |
| ansFromPage | 594 | 2 | 1 | setAnsFromPage |
| progEl | 2542 | 2 | 1 | progBand |
| rpnEl | 2742 | 2 | 1 | rpnPaint |
| previewTimer | 3708 | 2 | 1 | exprChanged |
| busyTimer | 5891 | 2 | 1 | commitWork |
| flashTimer | 6262 | 2 | 1 | flashRecorded |
| iRad | 16288 | 2 | 1 | computeCurveSolid |
| engineError | 37909 | 2 | 1 | tryEngine |
| heldTimer | 383 | 1 | 1 | heldNote |
| fitScales | 917 | 1 | 1 | applyTextSize |
| tapRef | 1915 | 1 | 1 | insertResult |
| liveRes | 1916 | 1 | 1 | showPreview |

## 部分ごとの関数


### helpers

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| tr | 341 | 1 | — | 0020-helpers.js |
| trf | 345 | 1 | — | 0020-helpers.js |
| vibrate | 350 | 1 | — | 0020-helpers.js |
| toast | 355 | 10 | toastTimer | 0020-helpers.js |
| heldNote | 384 | 5 | heldTimer | 0020-helpers.js |
| hideToast | 389 | 7 | toastTimer | 0020-helpers.js |
| copyText | 398 | 4 | — | 0020-helpers.js |
| openUrl | 402 | 4 | — | 0020-helpers.js |
| manualLang | 416 | 1 | — | 0020-helpers.js |
| manualUrl | 417 | 1 | — | 0020-helpers.js |
| manualPdf | 418 | 1 | — | 0020-helpers.js |
| loadManual | 419 | 11 | — | 0020-helpers.js |
| openManualWeb | 431 | 4 | — | 0020-helpers.js |
| openManual | 436 | 13 | — | 0020-helpers.js |
| toolNorm | 451 | 1 | — | 0020-helpers.js |
| renderManual | 452 | 35 | — | 0020-helpers.js |
| manualGo | 487 | 6 | — | 0020-helpers.js |

### bridge

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| pass | 545 | 1 | — | 0030-bridge.js |
| setAnsFromPage | 600 | 1 | ansFromPage | 0030-bridge.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| textMax | 895 | 1 | — | 0040-settings.js |
| clampText | 896 | 1 | — | 0040-settings.js |
| textFactor | 897 | 1 | — | 0040-settings.js |
| textScale | 898 | 1 | — | 0040-settings.js |
| histScale | 899 | 1 | — | 0040-settings.js |
| wrapMode | 907 | 1 | — | 0040-settings.js |
| wrapChars | 908 | 1 | — | 0040-settings.js |
| applyWrap | 909 | 5 | — | 0040-settings.js |
| applyTextSize | 918 | 16 | fitScales, refitT | 0040-settings.js |
| refitLines | 934 | 5 | refitT | 0040-settings.js |
| setTextFactor | 941 | 8 | — | 0040-settings.js |

### number format

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| deviceLocale | 1017 | 4 | — | 0050-number-format.js |
| localeFormat | 1024 | 11 | — | 0050-number-format.js |
| groupLike | 1042 | 14 | — | 0050-number-format.js |
| applyNumFmt | 1057 | 6 | NF, commaMode | 0050-number-format.js |
| mapSeps | 1099 | 14 | — | 0050-number-format.js |
| isDigit | 1113 | 1 | — | 0050-number-format.js |
| dotInComma | 1115 | 1 | — | 0050-number-format.js |
| ungroupDots | 1121 | 5 | — | 0050-number-format.js |
| unApart | 1129 | 1 | — | 0050-number-format.js |
| toInternal | 1130 | 12 | — | 0050-number-format.js |
| basedPoint | 1143 | 1 | — | 0050-number-format.js |
| toDisplay | 1148 | 1 | — | 0050-number-format.js |
| answerDisplay | 1150 | 1 | — | 0050-number-format.js |
| withSigns | 1151 | 7 | — | 0050-number-format.js |
| displayed | 1158 | 8 | — | 0050-number-format.js |
| mathSource | 1183 | 13 | — | 0050-number-format.js |
| commaMath | 1197 | 17 | — | 0050-number-format.js |
| decSign | 1215 | 1 | — | 0050-number-format.js |
| digitSpaces | 1218 | 1 | — | 0050-number-format.js |
| barsProblem | 1222 | 5 | — | 0050-number-format.js |
| givenExpr | 1229 | 4 | — | 0050-number-format.js |
| formatProblem | 1234 | 41 | — | 0050-number-format.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| readPro | 1288 | 8 | — | 0060-pro.js |
| proOffered | 1296 | 1 | — | 0060-pro.js |
| hasPro | 1297 | 1 | — | 0060-pro.js |
| proGate | 1368 | 6 | — | 0060-pro.js |
| maxPrecision | 1374 | 1 | — | 0060-pro.js |
| try3dLeft | 1384 | 4 | — | 0060-pro.js |
| can3d | 1388 | 1 | — | 0060-pro.js |
| may3d | 1390 | 1 | — | 0060-pro.js |
| open3dOk | 1392 | 6 | — | 0060-pro.js |
| startTry3d | 1398 | 6 | — | 0060-pro.js |
| endTry3d | 1405 | 7 | — | 0060-pro.js |
| showTry3d | 1412 | 1 | — | 0060-pro.js |
| trycadLeft | 1417 | 1 | — | 0060-pro.js |
| trycadMark | 1421 | 1 | — | 0060-pro.js |
| trycadWasOn | 1422 | 1 | — | 0060-pro.js |
| cadOk | 1423 | 12 | — | 0060-pro.js |
| endTrycad | 1435 | 6 | — | 0060-pro.js |
| left3d | 1443 | 6 | — | 0060-pro.js |
| reviewApi | 1473 | 4 | — | 0060-pro.js |
| reviewRec | 1477 | 1 | — | 0060-pro.js |
| installTime | 1485 | 6 | — | 0060-pro.js |
| reviewWhy | 1492 | 22 | — | 0060-pro.js |
| reviewMoment | 1515 | 6 | — | 0060-pro.js |
| askReview | 1521 | 6 | — | 0060-pro.js |
| reviewNote | 1527 | 1 | — | 0060-pro.js |
| noteUse | 1533 | 5 | — | 0060-pro.js |
| countGoodAnswer | 1538 | 9 | — | 0060-pro.js |
| reviewDone | 1548 | 7 | — | 0060-pro.js |
| decimalsOnly | 1562 | 1 | — | 0060-pro.js |
| withFraction | 1564 | 1 | — | 0060-pro.js |
| optsFor | 1565 | 4 | — | 0060-pro.js |
| addNotes | 1572 | 4 | — | 0060-pro.js |
| exactBeside | 1579 | 4 | — | 0060-pro.js |
| plainerForms | 1583 | 19 | — | 0060-pro.js |
| engineOpts | 1602 | 7 | — | 0060-pro.js |
| timeLimit | 1634 | 3 | — | 0060-pro.js |

### history

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fitHistory | 1652 | 14 | — | 0070-history.js |
| histLineCheck | 1694 | 16 | — | 0070-history.js |
| validAnsNo | 1710 | 1 | — | 0070-history.js |
| histNoOf | 1728 | 1 | — | 0070-history.js |
| numberLines | 1731 | 6 | histNo | 0070-history.js |
| ansSkip | 1746 | 1 | — | 0070-history.js |
| setAnsNos | 1755 | 4 | ansNos | 0070-history.js |
| ansOf | 1761 | 13 | — | 0070-history.js |
| ansFollowHistory | 1776 | 9 | — | 0070-history.js |
| ansOfNow | 1786 | 7 | — | 0070-history.js |
| keepAsAns | 1795 | 15 | — | 0070-history.js |
| ansAgain | 1810 | 22 | ansLater | 0070-history.js |
| ansNowIndex | 1833 | 6 | — | 0070-history.js |
| ansNowAt | 1840 | 6 | — | 0070-history.js |
| toAsk | 1861 | 1 | — | 0070-history.js |
| askUses | 1862 | 16 | — | 0070-history.js |
| saveHistoryNow | 1879 | 1 | — | 0070-history.js |
| trimHistory | 1882 | 6 | — | 0070-history.js |

### elements

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stickEnd | 1941 | 6 | histStickT | 0080-elements-1.js |
| histToEnd | 1947 | 1 | — | 0080-elements-1.js |
| histUser | 1948 | 1 | — | 0080-elements-1.js |
| pinHistHere | 1949 | 1 | histPinned | 0080-elements-1.js |
| markHistScrolled | 1975 | 4 | histScrolled | 0080-elements-1.js |
| histTouchEnd | 2016 | 1 | histDragged, histFlingTill, histTouching, histUserTill | 0080-elements-1.js |
| keepHistEnd | 2022 | 5 | — | 0080-elements-1.js |
| pinchBusy | 2043 | 1 | — | 0080-elements-1.js |
| pinchApply | 2046 | 9 | — | 0080-elements-1.js |
| freezeLong | 2059 | 9 | — | 0080-elements-1.js |
| thawLong | 2068 | 1 | — | 0080-elements-1.js |
| bindPinch | 2069 | 26 | pinch, pinchDone, pinchTipTimer | 0080-elements-1.js |
| varText | 2179 | 1 | — | 0080-elements-1.js |
| backToDigits | 2218 | 1 | — | 0080-elements-1.js |
| makeKey | 2219 | 49 | — | 0080-elements-1.js |
| bindPress | 2271 | 25 | — | 0080-elements-1.js |
| openVarPop | 2299 | 13 | — | 0080-elements-1.js |
| placeVarPop | 2312 | 6 | — | 0080-elements-1.js |
| closeVarPop | 2318 | 1 | — | 0080-elements-1.js |
| symPage | 2322 | 23 | — | 0080-elements-1.js |
| symFindKey | 2347 | 1 | — | 0080-elements-1.js |
| openSymFind | 2348 | 14 | — | 0080-elements-1.js |
| symFields | 2364 | 13 | — | 0080-elements-1.js |
| buildKeypad | 2382 | 42 | naturalRow, rpnKeys | 0080-elements-1.js |
| applyDualKeys | 2430 | 17 | dualKeys, page2 | 0080-elements-1.js |
| compactKeys | 2453 | 1 | — | 0080-elements-1.js |
| applyCompactKeys | 2454 | 12 | — | 0080-elements-1.js |
| setPage | 2466 | 13 | page, page2 | 0080-elements-1.js |
| renderPage | 2479 | 13 | — | 0080-elements-1.js |
| updateToolbar | 2492 | 9 | — | 0080-elements-1.js |
| progOn | 2512 | 1 | — | 0080-elements-1.js |
| progDigitOk | 2513 | 4 | — | 0080-elements-1.js |
| progType | 2518 | 7 | — | 0080-elements-1.js |
| progInt | 2526 | 5 | — | 0080-elements-1.js |
| progParts | 2531 | 11 | — | 0080-elements-1.js |
| progBand | 2543 | 10 | progEl | 0080-elements-1.js |
| progSave | 2553 | 1 | — | 0080-elements-1.js |
| rpnClean | 2569 | 10 | — | 0080-elements-1.js |
| rpnItem | 2580 | 8 | — | 0080-elements-1.js |
| rpnLine | 2589 | 1 | — | 0080-elements-1.js |
| rpnFill | 2591 | 6 | — | 0080-elements-1.js |
| rpnRenumber | 2598 | 7 | — | 0080-elements-1.js |
| rpnAllowed | 2605 | 1 | — | 0080-elements-1.js |
| rpnSave | 2607 | 1 | — | 0080-elements-1.js |
| rpnSnap | 2608 | 1 | — | 0080-elements-1.js |
| rpnKey | 2612 | 7 | — | 0080-elements-1.js |
| rpnArg | 2622 | 14 | — | 0080-elements-1.js |
| rpnWork | 2639 | 8 | commitUnc | 0080-elements-1.js |
| histEditing | 2649 | 1 | — | 0080-elements-1.js |
| rpnTake | 2650 | 16 | — | 0080-elements-1.js |
| rpnOp | 2666 | 25 | — | 0080-elements-1.js |
| rpnEnter | 2691 | 11 | — | 0080-elements-1.js |
| rpnSwap | 2702 | 11 | — | 0080-elements-1.js |
| rpnDrop | 2713 | 6 | — | 0080-elements-1.js |
| rpnUndo | 2719 | 7 | — | 0080-elements-1.js |
| rpnShown | 2730 | 12 | — | 0080-elements-1.js |
| rpnPaint | 2743 | 29 | rpnEl | 0080-elements-1.js |
| fitRpn | 2772 | 1 | — | 0080-elements-1.js |
| openProgKeys | 2775 | 6 | — | 0080-elements-1.js |
| progRefresh | 2782 | 5 | progLast | 0080-elements-1.js |
| progPaint | 2787 | 37 | — | 0080-elements-1.js |
| stepArrow | 2827 | 1 | — | 0080-elements-1.js |
| offersWords | 2839 | 6 | — | 0080-elements-1.js |
| setExpr | 2887 | 5 | — | 0080-elements-1.js |
| nfOpts | 2896 | 1 | — | 0080-elements-1.js |
| tgt | 2900 | 1 | — | 0080-elements-1.js |
| boxed | 2900 | 1 | — | 0080-elements-1.js |
| targetChanged | 2903 | 1 | — | 0080-elements-1.js |
| boxSelected | 2905 | 1 | — | 0080-elements-1.js |
| stepOver | 2907 | 1 | — | 0080-elements-1.js |
| insert | 2908 | 43 | — | 0080-elements-1.js |
| naturalNow | 2955 | 1 | — | 0080-elements-1.js |
| naturalKey | 2957 | 17 | — | 0080-elements-1.js |
| naturalMove | 2976 | 11 | — | 0080-elements-1.js |
| mlOn | 2995 | 1 | — | 0080-elements-1.js |
| mlSetup | 3005 | 31 | — | 0080-elements-1.js |
| mlTakeFocus | 3036 | 1 | — | 0080-elements-1.js |
| mlDrawn | 3038 | 1 | — | 0080-elements-1.js |
| mlFromField | 3042 | 23 | — | 0080-elements-1.js |
| mlPlain | 3065 | 5 | — | 0080-elements-1.js |
| mlChanged | 3072 | 9 | — | 0080-elements-1.js |
| mlText | 3081 | 1 | — | 0080-elements-1.js |
| mlKeyboard | 3082 | 2 | — | 0080-elements-1.js |
| mlWords | 3085 | 5 | — | 0080-elements-1.js |
| mlInsert | 3091 | 15 | — | 0080-elements-1.js |
| mlAction | 3107 | 8 | — | 0080-elements-1.js |
| action | 3115 | 90 | — | 0080-elements-1.js |
| toggleKeyboard | 3206 | 13 | kbdMinH, kbdW | 0080-elements-1.js |
| fitText | 3320 | 14 | — | 0080-elements-1.js |
| autosize | 3334 | 19 | — | 0080-elements-1.js |
| wrapScroll | 3356 | 7 | — | 0080-elements-1.js |
| wrapWidth | 3363 | 15 | — | 0080-elements-1.js |
| revealX | 3378 | 15 | — | 0080-elements-1.js |
| fitKeyTabs | 3401 | 24 | — | 0085-key-tabs-fit.js |
| lowScreen | 3440 | 1 | — | 0085-key-tabs-fit.js |
| fitLowKeys | 3441 | 19 | — | 0085-key-tabs-fit.js |
| KM_NAMES | 3477 | 1 | — | 0086-key-modes.js |
| kmParen | 3479 | 6 | — | 0086-key-modes.js |
| KM_KEYS | 3485 | 5 | — | 0086-key-modes.js |
| kmBuild | 3490 | 12 | — | 0086-key-modes.js |
| firstModes | 3511 | 5 | — | 0086-key-modes.js |
| kmTitle | 3524 | 1 | — | 0086-key-modes.js |
| kmChoose | 3525 | 5 | — | 0086-key-modes.js |
| kmSet | 3530 | 5 | — | 0086-key-modes.js |
| kmSync | 3536 | 24 | — | 0086-key-modes.js |
| kmLeave | 3561 | 1 | — | 0086-key-modes.js |
| focusExpr | 3562 | 11 | — | 0090-elements-2.js |
| normalizeJa | 3576 | 10 | — | 0090-elements-2.js |
| normalizeExpr | 3596 | 9 | — | 0090-elements-2.js |
| givenRead | 3612 | 61 | — | 0090-elements-2.js |
| stopped | 3674 | 1 | — | 0090-elements-2.js |
| partOnly | 3676 | 14 | — | 0090-elements-2.js |
| leftOver | 3691 | 4 | — | 0090-elements-2.js |
| normalizeField | 3698 | 7 | — | 0090-elements-2.js |
| draftNow | 3710 | 1 | — | 0090-elements-2.js |
| syncTyping | 3751 | 1 | — | 0090-elements-2.js |
| widthsNow | 3756 | 1 | — | 0090-elements-2.js |
| exprChanged | 3759 | 22 | previewTimer | 0090-elements-2.js |
| withoutOpenTo | 3783 | 1 | — | 0090-elements-2.js |
| asRead | 3784 | 1 | — | 0090-elements-2.js |
| treeProblem | 3807 | 30 | — | 0090-elements-2.js |
| isOpen | 3838 | 1 | — | 0090-elements-2.js |
| updateMathView | 3842 | 33 | — | 0090-elements-2.js |
| sameAsNotation | 3876 | 9 | — | 0090-elements-2.js |
| mathMarks | 3888 | 9 | — | 0090-elements-2.js |
| naturalSource | 3903 | 8 | — | 0090-elements-2.js |
| revealAt | 3911 | 10 | — | 0090-elements-2.js |
| revealIn | 3922 | 5 | — | 0090-elements-2.js |
| inputNotes | 3973 | 72 | — | 0090-elements-2.js |
| withNotes | 4047 | 10 | — | 0090-elements-2.js |
| previewFor | 4059 | 24 | — | 0090-elements-2.js |
| previewAnswer | 4084 | 9 | — | 0090-elements-2.js |
| previewRefs | 4096 | 9 | — | 0090-elements-2.js |
| stopPreview | 4107 | 1 | previewAgain | 0090-elements-2.js |
| runPreview | 4108 | 32 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 4147 | 17 | — | 0090-elements-2.js |
| resultOf | 4166 | 1 | — | 0090-elements-2.js |
| shownText | 4167 | 6 | — | 0090-elements-2.js |
| displayResult | 4173 | 7 | — | 0090-elements-2.js |
| typedAgain | 4184 | 5 | — | 0090-elements-2.js |
| copyResultText | 4189 | 5 | — | 0090-elements-2.js |
| latexOf | 4197 | 31 | — | 0090-elements-2.js |
| unitsTeX | 4231 | 20 | — | 0090-elements-2.js |
| ungroupText | 4253 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 4259 | 4 | — | 0090-elements-2.js |
| resultText | 4263 | 4 | — | 0090-elements-2.js |
| splitMatrices | 4274 | 40 | — | 0090-elements-2.js |
| supText | 4327 | 1 | — | 0090-elements-2.js |
| topApprox | 4329 | 13 | — | 0090-elements-2.js |
| answerWords | 4345 | 6 | — | 0090-elements-2.js |
| LIST_SEP | 4353 | 1 | — | 0090-elements-2.js |
| solved | 4354 | 1 | — | 0090-elements-2.js |
| plainDecimal | 4357 | 1 | — | 0090-elements-2.js |
| resultLines | 4367 | 7 | — | 0090-elements-2.js |
| hasUnits | 4375 | 1 | — | 0090-elements-2.js |
| noEndZeros | 4383 | 7 | — | 0090-elements-2.js |
| numberNodes | 4393 | 41 | — | 0090-elements-2.js |
| plainInto | 4435 | 14 | — | 0090-elements-2.js |
| groupText | 4455 | 14 | — | 0090-elements-2.js |
| mathWords | 4473 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 4537 | 8 | — | 0090-elements-2.js |
| mjRedraw | 4568 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 4605 | 13 | — | 0090-elements-2.js |
| showResult | 4619 | 9 | — | 0090-elements-2.js |
| nearFit | 4628 | 12 | — | 0090-elements-2.js |
| showOnly | 4640 | 20 | — | 0090-elements-2.js |
| showReply | 4660 | 1 | — | 0090-elements-2.js |
| fitLines | 4663 | 37 | — | 0090-elements-2.js |
| isMathWord | 4703 | 1 | — | 0090-elements-2.js |
| mathResult | 4706 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4921 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4922 | 6 | — | 0090-elements-2.js |
| argName | 5008 | 8 | — | 0090-elements-2.js |
| argNames | 5016 | 1 | — | 0090-elements-2.js |
| kindText | 5017 | 7 | — | 0090-elements-2.js |
| lineMessage | 5027 | 1 | — | 0090-elements-2.js |
| localMessage | 5028 | 1 | — | 0090-elements-2.js |
| engineMessage | 5029 | 16 | — | 0090-elements-2.js |
| sayable | 5053 | 1 | — | 0090-elements-2.js |
| POLE | 5054 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 5055 | 1 | — | 0090-elements-2.js |
| typedCall | 5057 | 4 | — | 0090-elements-2.js |
| TOO_LARGE | 5061 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 5072 | 1 | — | 0100-giac-1.js |
| casKind | 5076 | 4 | — | 0100-giac-1.js |
| lateReply | 5080 | 1 | — | 0100-giac-1.js |
| casUnsolved | 5082 | 10 | — | 0100-giac-1.js |
| typedDecimal | 5095 | 1 | — | 0100-giac-1.js |
| casApproxOnly | 5096 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 5106 | 7 | — | 0100-giac-1.js |
| casHint | 5114 | 13 | — | 0100-giac-1.js |
| casLoad | 5130 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 5134 | 9 | — | 0100-giac-1.js |
| casFailText | 5145 | 1 | — | 0100-giac-1.js |
| casPlain | 5152 | 1 | — | 0100-giac-1.js |
| casShownPlain | 5153 | 1 | — | 0100-giac-1.js |
| casPlainReply | 5158 | 6 | — | 0100-giac-1.js |
| casChecks | 5167 | 1 | — | 0100-giac-1.js |
| casSame | 5168 | 1 | — | 0100-giac-1.js |
| casClose | 5168 | 1 | — | 0100-giac-1.js |
| casBoolNum | 5169 | 1 | — | 0100-giac-1.js |
| casCheck | 5169 | 1 | — | 0100-giac-1.js |
| casPoleFail | 5176 | 26 | — | 0100-giac-1.js |
| casSidesFail | 5206 | 21 | — | 0100-giac-1.js |
| casAngled | 5232 | 1 | — | 0100-giac-1.js |
| giacPairExact | 5238 | 16 | — | 0100-giac-1.js |
| casSigned | 5257 | 9 | — | 0100-giac-1.js |
| casTry | 5267 | 142 | casUsed | 0100-giac-1.js |
| withGiac | 5415 | 21 | — | 0100-giac-1.js |
| undoneMessage | 5438 | 65 | — | 0100-giac-1.js |
| whyNone | 5504 | 6 | — | 0100-giac-1.js |
| topArgs | 5511 | 10 | — | 0100-giac-1.js |
| orderNote | 5523 | 3 | — | 0100-giac-1.js |
| INFINITE_SUM | 5526 | 1 | — | 0100-giac-1.js |
| engineForm | 5527 | 1 | — | 0100-giac-1.js |
| exactAgain | 5538 | 11 | — | 0100-giac-1.js |
| fixIntegral | 5549 | 32 | — | 0100-giac-1.js |
| QUANTITY | 5587 | 15 | — | 0100-giac-1.js |
| quantityName | 5602 | 1 | — | 0100-giac-1.js |
| dimText | 5604 | 12 | — | 0100-giac-1.js |
| mismatchNote | 5616 | 4 | — | 0100-giac-1.js |
| unitsNamed | 5626 | 11 | — | 0100-giac-1.js |
| targetOf | 5638 | 19 | — | 0100-giac-1.js |
| dimSum | 5658 | 1 | — | 0100-giac-1.js |
| powersOf | 5659 | 1 | — | 0100-giac-1.js |
| sourceOf | 5661 | 17 | — | 0100-giac-1.js |
| KIND_NAME | 5680 | 1 | — | 0100-giac-1.js |
| oneOfKinds | 5681 | 1 | — | 0100-giac-1.js |
| otherKind | 5682 | 1 | — | 0100-giac-1.js |
| nearKind | 5685 | 2 | — | 0100-giac-1.js |
| showUnitLine | 5743 | 25 | — | 0100-giac-1.js |
| showPreview | 5776 | 6 | liveRes | 0100-giac-1.js |
| squashExpr | 5786 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 5787 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 5788 | 39 | — | 0100-giac-1.js |
| inchHint | 5830 | 10 | — | 0100-giac-1.js |
| zeroPowIn | 5844 | 1 | — | 0100-giac-1.js |
| symbolNote | 5847 | 21 | — | 0100-giac-1.js |
| inNote | 5869 | 4 | — | 0100-giac-1.js |
| inchNote | 5873 | 10 | — | 0100-giac-1.js |
| cutMessage | 5884 | 6 | — | 0100-giac-1.js |
| STARTING | 5891 | 1 | — | 0100-giac-1.js |
| fieldEnd | 5906 | 1 | — | 0100-giac-1.js |
| fieldStep | 5907 | 1 | — | 0100-giac-1.js |
| later | 5908 | 1 | — | 0100-giac-1.js |
| waits | 5909 | 1 | — | 0100-giac-1.js |
| commit | 5930 | 17 | committing, stopping | 0100-giac-1.js |
| sayNote | 5949 | 5 | — | 0100-giac-1.js |
| unanswered | 5956 | 7 | — | 0100-giac-1.js |
| exactCame | 5966 | 3 | — | 0100-giac-1.js |
| commitWork | 5969 | 270 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 6254 | 1 | — | 0100-giac-1.js |
| keptStale | 6255 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 6259 | 1 | — | 0100-giac-1.js |
| flashRecorded | 6263 | 8 | flashTimer | 0100-giac-1.js |
| keptShow | 6274 | 11 | — | 0100-giac-1.js |
| keepLine | 6285 | 37 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 6326 | 20 | — | 0100-giac-1.js |
| releaseKept | 6348 | 32 | kept | 0100-giac-1.js |
| keptRoom | 6381 | 1 | — | 0100-giac-1.js |
| keptCut | 6388 | 50 | — | 0100-giac-1.js |
| keptStillNewest | 6439 | 5 | — | 0100-giac-1.js |
| refreshDefined | 6464 | 15 | defCount | 0100-giac-1.js |
| saveArgs | 6497 | 16 | — | 0100-giac-1.js |
| definitionKept | 6515 | 23 | — | 0100-giac-1.js |
| definitionMade | 6538 | 11 | — | 0100-giac-1.js |
| setInput | 6549 | 13 | — | 0100-giac-1.js |
| hasAns | 6568 | 1 | — | 0110-giac-2.js |
| ansResolved | 6569 | 14 | — | 0110-giac-2.js |
| nativeFailed | 6590 | 7 | — | 0110-giac-2.js |
| announce | 6622 | 7 | — | 0110-giac-2.js |
| formBoxes | 6655 | 1 | — | 0110-giac-2.js |
| cfRow | 6657 | 1 | — | 0110-giac-2.js |
| cfCol | 6658 | 1 | — | 0110-giac-2.js |
| cfOp | 6659 | 1 | — | 0110-giac-2.js |
| cfBig | 6660 | 1 | — | 0110-giac-2.js |
| cfT | 6661 | 1 | — | 0110-giac-2.js |
| cfLbl | 6662 | 1 | — | 0110-giac-2.js |
| textWidth | 6762 | 1 | — | 0110-giac-2.js |
| cfTeX | 6764 | 1 | — | 0110-giac-2.js |
| renderTeX | 6765 | 4 | — | 0110-giac-2.js |
| scanBox | 6773 | 11 | — | 0110-giac-2.js |
| boxText | 6785 | 5 | — | 0110-giac-2.js |
| asUnknown | 6793 | 5 | — | 0110-giac-2.js |
| formUnknown | 6801 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 6803 | 9 | — | 0110-giac-2.js |
| formVar | 6813 | 5 | — | 0110-giac-2.js |
| formValue | 6818 | 10 | — | 0110-giac-2.js |
| eqNames | 6829 | 4 | — | 0110-giac-2.js |
| countEq | 6833 | 1 | — | 0110-giac-2.js |
| formProblems | 6835 | 36 | — | 0110-giac-2.js |
| formMissing | 6872 | 9 | — | 0110-giac-2.js |
| openForm | 6882 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 7005 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 7067 | 24 | — | 0110-giac-2.js |
| matrixLayout | 7091 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 7141 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 7145 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 7180 | 7 | — | 0110-giac-2.js |
| showCellPos | 7187 | 5 | — | 0110-giac-2.js |
| matrixExpr | 7192 | 27 | — | 0110-giac-2.js |
| equationsLayout | 7221 | 10 | — | 0110-giac-2.js |
| saveEqCells | 7231 | 1 | — | 0110-giac-2.js |
| buildEquations | 7232 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 7266 | 2 | — | 0110-giac-2.js |
| removeEquation | 7268 | 10 | — | 0110-giac-2.js |
| eqVarNames | 7279 | 6 | — | 0110-giac-2.js |
| eqSide | 7286 | 5 | — | 0110-giac-2.js |
| solveExpr | 7291 | 13 | — | 0110-giac-2.js |
| matrixProblem | 7305 | 4 | — | 0110-giac-2.js |
| closeForm | 7309 | 11 | editTarget | 0110-giac-2.js |
| formNext | 7321 | 4 | — | 0110-giac-2.js |
| focusBox | 7328 | 8 | editTarget | 0110-giac-2.js |
| formMove | 7337 | 11 | — | 0110-giac-2.js |
| formEnter | 7351 | 17 | — | 0110-giac-2.js |
| formChanged | 7368 | 68 | — | 0110-giac-2.js |
| revealResult | 7440 | 14 | — | 0110-giac-2.js |
| formInsert | 7455 | 16 | — | 0110-giac-2.js |
| formCalculate | 7471 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 7504 | 8 | — | 0110-giac-2.js |
| formRestore | 7512 | 8 | — | 0110-giac-2.js |
| formRemember | 7521 | 19 | — | 0110-giac-2.js |
| keepDraft | 7543 | 5 | — | 0110-giac-2.js |
| updateFormBar | 7548 | 5 | — | 0110-giac-2.js |
| formStep | 7554 | 14 | — | 0110-giac-2.js |
| formClear | 7568 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 7579 | 23 | — | 0110-giac-2.js |
| matrixCells | 7603 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 7613 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 7626 | 8 | — | 0110-giac-2.js |
| tableIn | 7643 | 18 | — | 0110-giac-2.js |
| splitRow | 7661 | 1 | — | 0110-giac-2.js |
| pasteValue | 7677 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 7685 | 10 | — | 0110-giac-2.js |
| pastedValues | 7696 | 7 | — | 0110-giac-2.js |
| pastedCells | 7704 | 8 | — | 0110-giac-2.js |
| pasteText | 7714 | 6 | — | 0110-giac-2.js |
| clipApi | 7723 | 1 | — | 0110-giac-2.js |
| clipShow | 7726 | 4 | — | 0110-giac-2.js |
| clipLook | 7730 | 8 | — | 0110-giac-2.js |
| clipPaste | 7738 | 11 | — | 0110-giac-2.js |
| pasteChoice | 7751 | 62 | — | 0110-giac-2.js |
| pastedExpr | 7820 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 7829 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 7858 | 27 | — | 0110-giac-2.js |
| parseBlock | 7886 | 14 | — | 0110-giac-2.js |
| matrixPaste | 7900 | 21 | — | 0110-giac-2.js |
| formPaste | 7921 | 28 | — | 0110-giac-2.js |
| splitTop | 7951 | 11 | — | 0110-giac-2.js |
| formFromExpr | 7962 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 8005 | 9 | — | 0110-giac-2.js |
| hasX | 8020 | 1 | — | 0110-giac-2.js |
| r6 | 8021 | 1 | — | 0110-giac-2.js |
| eqVars | 8022 | 4 | — | 0110-giac-2.js |
| formGraphable | 8026 | 19 | — | 0110-giac-2.js |
| resultNumbers | 8046 | 12 | — | 0110-giac-2.js |
| around | 8058 | 1 | — | 0110-giac-2.js |
| pairText | 8060 | 1 | — | 0110-giac-2.js |
| formGraph | 8061 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 8145 | 11 | — | 0120-giac-3.js |
| plotSystem | 8157 | 15 | — | 0120-giac-3.js |
| matrixRows | 8183 | 15 | — | 0120-giac-3.js |
| graphRoute | 8198 | 39 | — | 0120-giac-3.js |
| graphOf | 8237 | 23 | — | 0120-giac-3.js |
| graphLabel | 8261 | 2 | — | 0120-giac-3.js |
| plottable | 8268 | 3 | — | 0120-giac-3.js |
| lastNumberAt | 8280 | 4 | — | 0120-giac-3.js |
| lastNumRoom | 8297 | 8 | — | 0120-giac-3.js |
| updateNextBox | 8307 | 1 | — | 0120-giac-3.js |
| beforeClose | 8309 | 4 | — | 0120-giac-3.js |
| selectBox | 8315 | 17 | — | 0120-giac-3.js |
| firstPart | 8334 | 1 | — | 0120-giac-3.js |
| referenceParts | 8348 | 1 | — | 0120-giac-3.js |
| referenceText | 8349 | 1 | — | 0120-giac-3.js |
| replaceRefs | 8350 | 1 | — | 0120-giac-3.js |
| lineRefs | 8352 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 8353 | 20 | — | 0120-giac-3.js |
| bareOfRefs | 8380 | 1 | — | 0120-giac-3.js |
| resolveRefs | 8402 | 1 | — | 0120-giac-3.js |
| asValue | 8405 | 1 | — | 0120-giac-3.js |
| refsPut | 8407 | 23 | — | 0120-giac-3.js |
| putAns | 8436 | 8 | — | 0120-giac-3.js |
| ansPutIn | 8447 | 1 | — | 0120-giac-3.js |
| isOwnName | 8458 | 1 | — | 0120-giac-3.js |
| ansApart | 8459 | 1 | — | 0120-giac-3.js |
| ansFixed | 8460 | 12 | — | 0120-giac-3.js |
| ansNot | 8472 | 4 | — | 0120-giac-3.js |
| expandHistRefs | 8487 | 1 | — | 0120-giac-3.js |
| hasConstant | 8520 | 4 | — | 0120-giac-3.js |
| madeFunction | 8525 | 1 | — | 0120-giac-3.js |
| rowValue | 8527 | 10 | — | 0120-giac-3.js |
| wrapValue | 8542 | 1 | — | 0120-giac-3.js |
| shownRoundNote | 8545 | 7 | — | 0120-giac-3.js |
| roundHowText | 8553 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 8559 | 1 | — | 0120-giac-3.js |
| approxDecimal | 8565 | 1 | — | 0120-giac-3.js |
| sureZeros | 8570 | 6 | — | 0120-giac-3.js |
| endsOf | 8577 | 4 | — | 0120-giac-3.js |
| endsOfEach | 8581 | 1 | — | 0120-giac-3.js |
| farFrom | 8583 | 8 | — | 0120-giac-3.js |
| halfUlp | 8592 | 1 | — | 0120-giac-3.js |
| keptValue | 8600 | 11 | — | 0120-giac-3.js |
| applyUnc | 8613 | 1 | — | 0120-giac-3.js |
| settlePM | 8618 | 1 | — | 0120-giac-3.js |
| settleUnc | 8623 | 24 | — | 0120-giac-3.js |
| pmRight | 8664 | 1 | — | 0120-giac-3.js |
| lossKind | 8665 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 8680 | 1 | — | 0120-giac-3.js |
| lossFound | 8684 | 18 | — | 0120-giac-3.js |
| settleLoss | 8704 | 35 | — | 0120-giac-3.js |
| lossPreview | 8741 | 6 | — | 0120-giac-3.js |
| decParts | 8749 | 1 | — | 0120-giac-3.js |
| sigDigits | 8751 | 1 | — | 0120-giac-3.js |
| roundSig | 8753 | 1 | — | 0120-giac-3.js |
| decAgree | 8755 | 1 | — | 0120-giac-3.js |
| curPrecision | 8757 | 1 | — | 0120-giac-3.js |
| ansPrecision | 8761 | 1 | — | 0120-giac-3.js |
| ansBack | 8777 | 9 | ansLater | 0120-giac-3.js |
| isSure | 8794 | 1 | — | 0120-giac-3.js |
| bigGet | 8800 | 1 | — | 0120-giac-3.js |
| forgetWorked | 8803 | 1 | — | 0120-giac-3.js |
| bigTried | 8804 | 1 | — | 0120-giac-3.js |
| hpGet | 8805 | 1 | — | 0120-giac-3.js |
| selUnc | 8809 | 5 | — | 0120-giac-3.js |
| lineUsable | 8815 | 1 | — | 0120-giac-3.js |
| refApprox | 8817 | 7 | — | 0120-giac-3.js |
| refineRefs | 8828 | 36 | — | 0120-giac-3.js |
| askExact | 8874 | 8 | — | 0120-giac-3.js |
| askValue | 8882 | 14 | — | 0120-giac-3.js |
| sameAsShown | 8898 | 23 | — | 0120-giac-3.js |
| knowSure | 8923 | 26 | — | 0120-giac-3.js |
| sureRefs | 8950 | 6 | — | 0120-giac-3.js |
| lineAgain | 8961 | 1 | — | 0120-giac-3.js |
| ungrouped | 8962 | 1 | — | 0120-giac-3.js |
| bigExact | 8963 | 28 | — | 0120-giac-3.js |
| endsWithValue | 9004 | 11 | — | 0120-giac-3.js |
| startsWithValue | 9016 | 6 | — | 0120-giac-3.js |
| isFunctionName | 9022 | 4 | — | 0120-giac-3.js |
| insertResult | 9027 | 36 | tapRef | 0120-giac-3.js |
| addTapMark | 9065 | 9 | — | 0120-giac-3.js |
| dropTapMark | 9074 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 9076 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 9082 | 1 | — | 0120-giac-3.js |
| paintTapMark | 9083 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 9091 | 1 | — | 0120-giac-3.js |
| renderHistory | 9099 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 9138 | 6 | — | 0120-giac-3.js |
| drawOlder | 9144 | 16 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 9161 | 1 | — | 0120-giac-3.js |
| prettyExpr | 9165 | 12 | — | 0120-giac-3.js |
| seenExpr | 9178 | 1 | — | 0120-giac-3.js |
| historyItem | 9180 | 63 | — | 0120-giac-3.js |
| fitResultBox | 9245 | 21 | — | 0120-giac-3.js |
| fitMatrices | 9271 | 16 | — | 0120-giac-3.js |
| oneItems | 9294 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 9295 | 1 | — | 0120-giac-3.js |
| oneLineMay | 9296 | 11 | — | 0120-giac-3.js |
| oneLines | 9307 | 19 | — | 0120-giac-3.js |
| edgeFade | 9328 | 6 | — | 0120-giac-3.js |
| fadeSel | 9338 | 1 | — | 0120-giac-3.js |
| fadesIn | 9339 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 9352 | 9 | — | 0120-giac-3.js |
| bindLongPress | 9365 | 27 | — | 0120-giac-3.js |
| placeNumbers | 9399 | 16 | numQ | 0120-giac-3.js |
| lineFsMax | 9421 | 1 | — | 0120-giac-3.js |
| lineFsApply | 9422 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 9430 | 34 | sheetResolve | 0120-giac-3.js |
| menuName | 9465 | 1 | — | 0120-giac-3.js |
| historyMenu | 9466 | 93 | — | 0120-giac-3.js |
| functionOfX | 9561 | 8 | — | 0130-next-steps-and-details-1.js |
| outerParens | 9570 | 5 | — | 0130-next-steps-and-details-1.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 9585 | 59 | — | 0130-next-steps-and-details-1.js |
| percentStep | 9644 | 5 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 9651 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 9661 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 9673 | 15 | — | 0130-next-steps-and-details-1.js |
| runStep | 9688 | 5 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 9693 | 12 | — | 0130-next-steps-and-details-1.js |
| formSays | 9706 | 1 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 9708 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 9721 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 9724 | 14 | — | 0130-next-steps-and-details-1.js |
| vtDec | 9745 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 9751 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 9752 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 9759 | 26 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 9789 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 9790 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 9794 | 18 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 9812 | 109 | — | 0130-next-steps-and-details-1.js |
| detailRows | 9930 | 41 | — | 0130-next-steps-and-details-1.js |
| openWhole | 9978 | 189 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 10167 | 62 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 10230 | 34 | — | 0130-next-steps-and-details-1.js |
| unitRows | 10265 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 10286 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 11400 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 11414 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 11417 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 11423 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 11424 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 11441 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 11445 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 11446 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 11458 | 8 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 11468 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 11530 | 38 | — | 0140-next-steps-and-details-2.js |
| openSteps | 11570 | 132 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 11703 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 11740 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 11747 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 11748 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 11760 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 11761 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 11762 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 11763 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 11769 | 29 | histEdit | 0150-a-line-of-the.js |
| backToDraft | 11798 | 1 | — | 0150-a-line-of-the.js |
| markEditing | 11805 | 1 | — | 0150-a-line-of-the.js |
| toolLinePassed | 11817 | 7 | — | 0150-a-line-of-the.js |
| addToolLine | 11826 | 16 | histPinned | 0150-a-line-of-the.js |
| syncLiveRow | 11842 | 47 | — | 0150-a-line-of-the.js |
| liveCell | 11896 | 40 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 11937 | 7 | — | 0150-a-line-of-the.js |
| caretX | 11946 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 11955 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 11964 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 11974 | 14 | — | 0150-a-line-of-the.js |
| caretKept | 11990 | 7 | — | 0150-a-line-of-the.js |
| caretDown | 11998 | 5 | — | 0150-a-line-of-the.js |
| revealCaret | 12004 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 12020 | 1 | — | 0150-a-line-of-the.js |
| endHistEdit | 12024 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 12036 | 1 | — | 0150-a-line-of-the.js |
| escRe | 12037 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 12039 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 12042 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 12048 | 12 | — | 0150-a-line-of-the.js |
| mayHide | 12064 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 12065 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 12067 | 6 | — | 0150-a-line-of-the.js |
| noAnsYet | 12074 | 4 | — | 0150-a-line-of-the.js |
| ansGone | 12095 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 12106 | 1 | — | 0150-a-line-of-the.js |
| editRefs | 12117 | 19 | — | 0150-a-line-of-the.js |
| ownAns | 12140 | 9 | — | 0150-a-line-of-the.js |
| heldFor | 12150 | 6 | — | 0150-a-line-of-the.js |
| memValue | 12160 | 6 | — | 0150-a-line-of-the.js |
| memPut | 12167 | 1 | — | 0150-a-line-of-the.js |
| snapEntry | 12175 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 12176 | 1 | — | 0150-a-line-of-the.js |
| usedBelow | 12225 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 12229 | 12 | — | 0150-a-line-of-the.js |
| recalcNamed | 12241 | 45 | — | 0150-a-line-of-the.js |
| spreadAsked | 12295 | 7 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 12307 | 14 | — | 0150-a-line-of-the.js |
| defAbove | 12325 | 1 | — | 0150-a-line-of-the.js |
| namesOf | 12326 | 1 | — | 0150-a-line-of-the.js |
| usedInDef | 12327 | 1 | — | 0150-a-line-of-the.js |
| namesPast | 12327 | 1 | — | 0150-a-line-of-the.js |
| nameGone | 12327 | 1 | — | 0150-a-line-of-the.js |
| ownNames | 12331 | 11 | — | 0150-a-line-of-the.js |
| staleNote | 12342 | 1 | — | 0150-a-line-of-the.js |
| goneMessage | 12343 | 1 | — | 0150-a-line-of-the.js |
| giveLine | 12349 | 16 | — | 0150-a-line-of-the.js |
| giveNames | 12366 | 6 | — | 0150-a-line-of-the.js |
| namesBack | 12373 | 7 | — | 0150-a-line-of-the.js |
| editDependents | 12384 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 12392 | 25 | — | 0150-a-line-of-the.js |
| isAnsNow | 12420 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 12422 | 14 | — | 0150-a-line-of-the.js |
| redrawEntries | 12436 | 11 | — | 0150-a-line-of-the.js |
| revealHistLine | 12451 | 32 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 12484 | 11 | — | 0150-a-line-of-the.js |
| madeOf | 12498 | 6 | — | 0150-a-line-of-the.js |
| oneNumber | 12505 | 1 | — | 0150-a-line-of-the.js |
| readingNote | 12506 | 7 | — | 0150-a-line-of-the.js |
| heldHistEdit | 12518 | 5 | — | 0150-a-line-of-the.js |
| applyHistEdit | 12523 | 161 | histEdit | 0150-a-line-of-the.js |
| tapButton | 12685 | 6 | — | 0150-a-line-of-the.js |
| sheet | 12696 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 12714 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 12723 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 12744 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 12750 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 12771 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 12777 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 12787 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 12802 | 25 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 12835 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 12840 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 12879 | 12 | — | 0150-a-line-of-the.js |
| sheetName | 12907 | 4 | — | 0150-a-line-of-the.js |
| layers | 12911 | 17 | — | 0150-a-line-of-the.js |
| panel | 12930 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 12975 | 72 | — | 0150-a-line-of-the.js |
| fitTitle | 13050 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 13081 | 13 | — | 0150-a-line-of-the.js |
| recalcWithDigits | 13098 | 50 | — | 0150-a-line-of-the.js |
| openRates | 13149 | 27 | ratesTime | 0150-a-line-of-the.js |
| promptSheet | 13179 | 20 | sheetResolve | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 13206 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 13211 | 14 | — | 0160-examples.js |
| runStarter | 13225 | 6 | nextOpts | 0160-examples.js |
| inRadians | 13235 | 1 | — | 0160-examples.js |
| useExample | 13377 | 4 | — | 0160-examples.js |
| openExamples | 13381 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 13417 | 8 | — | 0170-catalogs.js |
| readCatalog | 13432 | 33 | — | 0170-catalogs.js |
| addPrefixed | 13498 | 8 | — | 0170-catalogs.js |
| addCurrencies | 13506 | 7 | — | 0170-catalogs.js |
| catName | 13554 | 1 | — | 0170-catalogs.js |
| openCatalog | 13724 | 67 | — | 0170-catalogs.js |
| localName | 13796 | 8 | — | 0170-catalogs.js |
| catalogRow | 13804 | 39 | — | 0170-catalogs.js |
| syntaxArgs | 13844 | 6 | — | 0170-catalogs.js |
| argSep | 13852 | 1 | — | 0170-catalogs.js |
| syntaxText | 13853 | 9 | — | 0170-catalogs.js |
| functionTemplate | 13864 | 4 | — | 0170-catalogs.js |
| useItem | 13868 | 5 | — | 0170-catalogs.js |
| unitText | 13911 | 5 | — | 0170-catalogs.js |
| loadSugData | 13916 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 13923 | 26 | sugData | 0170-catalogs.js |
| sugContext | 13951 | 16 | — | 0170-catalogs.js |
| lookupUnit | 13967 | 15 | — | 0170-catalogs.js |
| unitsIn | 13984 | 14 | — | 0170-catalogs.js |
| unitNote | 13998 | 1 | — | 0170-catalogs.js |
| conversionChips | 14038 | 13 | — | 0170-catalogs.js |
| nameChips | 14053 | 40 | — | 0170-catalogs.js |
| ownChips | 14094 | 7 | — | 0170-catalogs.js |
| unitCategory | 14102 | 4 | — | 0170-catalogs.js |
| showSuggest | 14106 | 11 | — | 0170-catalogs.js |
| applySuggest | 14118 | 21 | — | 0170-catalogs.js |
| ARG_WORDS | 14144 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 14186 | 62 | — | 0170-catalogs.js |
| argContext | 14254 | 18 | — | 0170-catalogs.js |
| updateArgHint | 14272 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 14309 | 19 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 14343 | 1 | — | 0180-plot.js |
| topParts | 14345 | 12 | — | 0180-plot.js |
| topEquals | 14358 | 9 | — | 0180-plot.js |
| polarText | 14368 | 1 | — | 0180-plot.js |
| lineItems | 14370 | 28 | — | 0180-plot.js |
| equal2dKey | 14402 | 1 | — | 0180-plot.js |
| equal2dFor | 14403 | 9 | — | 0180-plot.js |
| plotItems | 14412 | 7 | — | 0180-plot.js |
| itemDefines | 14422 | 1 | — | 0180-plot.js |
| boxKind | 14437 | 1 | — | 0180-plot.js |
| tRange | 14439 | 1 | — | 0180-plot.js |
| sampleCurve | 14441 | 28 | — | 0180-plot.js |
| marchCells | 14471 | 48 | — | 0180-plot.js |
| gridAxis | 14519 | 1 | — | 0180-plot.js |
| computeImplicit | 14521 | 50 | — | 0180-plot.js |
| implicitWindow | 14572 | 8 | — | 0180-plot.js |
| shownExpr | 14583 | 1 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 14595 | 1 | — | 0190-sliders.js |
| fkLetters | 14598 | 4 | — | 0190-sliders.js |
| sliderLetters | 14602 | 10 | — | 0190-sliders.js |
| withSliders | 14613 | 4 | — | 0190-sliders.js |
| sliderOf | 14620 | 9 | — | 0190-sliders.js |
| sliderSet | 14629 | 5 | — | 0190-sliders.js |
| sliderValues | 14634 | 5 | — | 0190-sliders.js |
| sliderShown | 14639 | 1 | — | 0190-sliders.js |
| sliderBox | 14642 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 14770 | 22 | — | 0190-sliders.js |
| sliderGif | 14794 | 39 | — | 0190-sliders.js |
| frameWithBand | 14834 | 12 | — | 0190-sliders.js |
| closedCurve | 14848 | 6 | — | 0190-sliders.js |
| selfCrossings | 14860 | 35 | — | 0190-sliders.js |
| crossesItself | 14895 | 40 | — | 0190-sliders.js |
| polarCover | 14944 | 42 | — | 0190-sliders.js |
| overlapShare | 14986 | 38 | — | 0190-sliders.js |
| polarAreaParts | 15026 | 31 | — | 0190-sliders.js |
| curvesBoxOf | 15057 | 1 | — | 0190-sliders.js |
| curveValue | 15058 | 21 | — | 0190-sliders.js |
| curveToolsChanged | 15079 | 23 | — | 0190-sliders.js |
| computeCurves | 15102 | 12 | — | 0190-sliders.js |
| curvesBox | 15115 | 8 | — | 0190-sliders.js |
| drawCurves | 15123 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 15143 | 10 | — | 0190-sliders.js |
| openPlot | 15153 | 213 | — | 0190-sliders.js |
| openPlotWith | 15374 | 30 | — | 0190-sliders.js |
| askEngine | 15409 | 4 | — | 0190-sliders.js |
| askNumber | 15418 | 4 | — | 0190-sliders.js |
| askText | 15424 | 1 | — | 0190-sliders.js |
| withoutC | 15428 | 8 | — | 0190-sliders.js |
| applyPending | 15437 | 45 | — | 0190-sliders.js |
| compute | 15496 | 100 | — | 0190-sliders.js |
| autoView | 15596 | 50 | — | 0190-sliders.js |
| ctlRoom | 15647 | 4 | — | 0190-sliders.js |
| withoutRoom | 15652 | 5 | — | 0190-sliders.js |
| gifRoom | 15658 | 5 | — | 0190-sliders.js |
| niceStep | 15663 | 6 | — | 0190-sliders.js |
| fmt | 15670 | 7 | — | 0190-sliders.js |
| gridValues | 15679 | 8 | — | 0190-sliders.js |
| viewOk | 15688 | 4 | — | 0190-sliders.js |
| draw | 15692 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 15803 | 27 | — | 0190-sliders.js |
| shortValue | 15832 | 10 | — | 0190-sliders.js |
| zoom | 15842 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 15873 | 134 | — | 0190-sliders.js |
| showPoint | 16007 | 22 | — | 0190-sliders.js |
| setItems | 16030 | 29 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 16062 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 16110 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 16111 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 16116 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 16135 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 16139 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 16140 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 16155 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 16184 | 10 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 16198 | 21 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 16223 | 53 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 16286 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 16291 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 16292 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 16294 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 16298 | 10 | — | 0210-integrals-for-lengths-areas.js |
| arcText | 16310 | 13 | — | 0210-integrals-for-lengths-areas.js |
| symText | 16324 | 5 | — | 0210-integrals-for-lengths-areas.js |
| surfaceText | 16330 | 4 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 16339 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 16365 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 16383 | 22 | — | 0210-integrals-for-lengths-areas.js |
| halved | 16407 | 10 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 16419 | 8 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 16428 | 1 | — | 0210-integrals-for-lengths-areas.js |
| nothing | 16431 | 1 | — | 0210-integrals-for-lengths-areas.js |
| trusted | 16433 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 16441 | 14 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 16461 | 22 | — | 0210-integrals-for-lengths-areas.js |
| simpsonTurn | 16484 | 8 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 16492 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 16494 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 16508 | 26 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 16534 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 16536 | 5 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 16542 | 15 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 16564 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 16566 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 16586 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 16609 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 16615 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 16623 | 19 | — | 0220-only-where-the-functions.js |
| realIntervals | 16645 | 30 | — | 0220-only-where-the-functions.js |
| fineSamples | 16676 | 4 | — | 0220-only-where-the-functions.js |
| endSamples | 16682 | 6 | — | 0220-only-where-the-functions.js |
| breakIn | 16692 | 31 | — | 0220-only-where-the-functions.js |
| breaksOf | 16724 | 19 | — | 0220-only-where-the-functions.js |
| valuesAt | 16744 | 1 | — | 0220-only-where-the-functions.js |
| smoothAt | 16746 | 9 | — | 0220-only-where-the-functions.js |
| cornerIn | 16756 | 16 | — | 0220-only-where-the-functions.js |
| topIn | 16774 | 7 | — | 0220-only-where-the-functions.js |
| partsAt | 16782 | 5 | — | 0220-only-where-the-functions.js |
| zerosTouched | 16791 | 27 | — | 0220-only-where-the-functions.js |
| intersectParts | 16821 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 16833 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 16846 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 16848 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 16853 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 16859 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 16860 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 16862 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 16863 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 16870 | 8 | — | 0220-only-where-the-functions.js |
| curveRange | 16880 | 6 | — | 0220-only-where-the-functions.js |
| curveOwn | 16888 | 51 | — | 0220-only-where-the-functions.js |
| cuspsOf | 16940 | 19 | — | 0220-only-where-the-functions.js |
| arcByValues | 16961 | 4 | — | 0220-only-where-the-functions.js |
| roughly | 16966 | 7 | — | 0220-only-where-the-functions.js |
| integralInPieces | 16974 | 12 | — | 0220-only-where-the-functions.js |
| curveLength | 16989 | 29 | — | 0220-only-where-the-functions.js |
| computeLength | 17021 | 63 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 17090 | 65 | — | 0230-area.js |
| syncAreaBox | 17156 | 8 | — | 0230-area.js |
| setAreaOpen | 17166 | 11 | — | 0230-area.js |
| revToggled | 17179 | 11 | — | 0230-area.js |
| revFailed | 17198 | 6 | — | 0230-area.js |
| revLit | 17204 | 1 | — | 0230-area.js |
| revTo3d | 17205 | 25 | — | 0230-area.js |
| revHint | 17232 | 13 | — | 0230-area.js |
| revReady | 17247 | 7 | — | 0230-area.js |
| buildShapes | 17258 | 27 | — | 0230-area.js |
| buildShapes2d | 17285 | 1 | — | 0230-area.js |
| drawShape2d | 17288 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 17300 | 23 | — | 0230-area.js |
| areaG | 17323 | 1 | — | 0230-area.js |
| areaTyped | 17327 | 1 | — | 0230-area.js |
| areaPairChanged | 17328 | 69 | — | 0230-area.js |
| areaEdgeMoved | 17400 | 16 | — | 0230-area.js |
| findCrossings | 17420 | 52 | — | 0230-area.js |
| crossingsOver | 17475 | 12 | — | 0230-area.js |
| short | 17488 | 1 | — | 0230-area.js |
| splitRoots | 17490 | 8 | — | 0230-area.js |
| computeArea | 17501 | 12 | — | 0230-area.js |
| areaNotDrawn | 17514 | 10 | — | 0230-area.js |
| areaKey | 17525 | 4 | — | 0230-area.js |
| showAreaMode | 17529 | 7 | — | 0230-area.js |
| setAreaMode | 17536 | 11 | — | 0230-area.js |
| revealArea | 17548 | 9 | — | 0230-area.js |
| computeAreaOnly | 17558 | 95 | — | 0230-area.js |
| seriesY | 17655 | 11 | — | 0230-area.js |
| drawArea | 17666 | 88 | — | 0230-area.js |
| fmtK | 17755 | 5 | — | 0230-area.js |
| revState | 17761 | 4 | — | 0230-area.js |
| revUndoable | 17765 | 12 | — | 0230-area.js |
| revRestore | 17777 | 7 | — | 0230-area.js |
| revOpen | 17785 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 17804 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 17805 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 17807 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 17812 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 17824 | 1 | — | 0240-solids-of-revolution.js |
| revInside | 17827 | 11 | — | 0240-solids-of-revolution.js |
| revSolve | 17840 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 17855 | 48 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 17904 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 17911 | 5 | — | 0240-solids-of-revolution.js |
| poleEndless | 17918 | 8 | — | 0240-solids-of-revolution.js |
| revIntegral | 17929 | 21 | — | 0240-solids-of-revolution.js |
| areaByPieces | 17952 | 20 | — | 0240-solids-of-revolution.js |
| areaAgrees | 17973 | 12 | — | 0240-solids-of-revolution.js |
| revConst | 17987 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 17997 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 18001 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 18056 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 18058 | 145 | — | 0240-solids-of-revolution.js |
| revSymmetric | 18204 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 18231 | 88 | — | 0240-solids-of-revolution.js |
| buildRevolution | 18322 | 143 | — | 0240-solids-of-revolution.js |
| revPappus | 18468 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 18500 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 18513 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 18529 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 18530 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 18532 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 18544 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 18557 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 18564 | 4 | — | 0240-solids-of-revolution.js |
| radText | 18568 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 18579 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 18785 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 18802 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 18968 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 18986 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 18989 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 19013 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 19033 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 19040 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 19065 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 19078 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 19144 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 19257 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 19292 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 19305 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 19335 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 19357 | 1 | — | 0260-volume.js |
| shapeTo3d | 19359 | 7 | — | 0260-volume.js |
| buildVolume3d | 19366 | 146 | — | 0260-volume.js |
| volumeAuto | 19514 | 10 | — | 0260-volume.js |
| volumeAndSurface | 19526 | 7 | — | 0260-volume.js |
| drawSphere | 19535 | 26 | — | 0260-volume.js |
| clearVolume | 19562 | 8 | — | 0260-volume.js |
| setVolumeShade | 19572 | 15 | — | 0260-volume.js |
| solidNow | 19595 | 7 | — | 0260-volume.js |
| showSolidValues | 19602 | 17 | — | 0260-volume.js |
| solidRefresh | 19620 | 4 | — | 0260-volume.js |
| closeVolumeBox | 19625 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 19632 | 30 | — | 0260-volume.js |
| volumeSetup | 19663 | 10 | — | 0260-volume.js |
| realRegion | 19683 | 10 | — | 0260-volume.js |
| findRealRegion | 19693 | 58 | — | 0260-volume.js |
| signChanges | 19752 | 9 | — | 0260-volume.js |
| polar | 19761 | 1 | — | 0260-volume.js |
| regionExpr | 19764 | 6 | — | 0260-volume.js |
| regionNumeric | 19772 | 10 | — | 0260-volume.js |
| regionDigits | 19783 | 1 | — | 0260-volume.js |
| regionExact | 19789 | 1 | — | 0260-volume.js |
| regionIntegral | 19792 | 8 | — | 0260-volume.js |
| aboutValue | 19801 | 1 | — | 0260-volume.js |
| computeVolume | 19804 | 32 | — | 0260-volume.js |
| encOffer | 19839 | 9 | — | 0260-volume.js |
| computeSurface | 19850 | 71 | — | 0260-volume.js |
| encD | 19944 | 1 | — | 0260-volume.js |
| encGrid | 19946 | 5 | — | 0260-volume.js |
| encParts | 19952 | 22 | — | 0260-volume.js |
| encEdge | 19976 | 14 | — | 0260-volume.js |
| nearSimples | 19991 | 12 | — | 0260-volume.js |
| nearSimple | 20003 | 1 | — | 0260-volume.js |
| shiftSq | 20005 | 1 | — | 0260-volume.js |
| encValues | 20007 | 1 | — | 0260-volume.js |
| encRound | 20009 | 39 | — | 0260-volume.js |
| encRect | 20050 | 33 | — | 0260-volume.js |
| encSum | 20085 | 28 | — | 0260-volume.js |
| encNumeric | 20115 | 6 | — | 0260-volume.js |
| encText | 20122 | 12 | — | 0260-volume.js |
| encExpr | 20136 | 13 | — | 0260-volume.js |
| encIntegral | 20151 | 20 | — | 0260-volume.js |
| encRegion | 20174 | 34 | — | 0260-volume.js |
| computeEnclosed | 20209 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 20299 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 20300 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 20313 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 20325 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 20346 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 20348 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 20448 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 20521 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 20538 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 20538 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 20540 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 20548 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 20563 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 20571 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 20577 | 33 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 20612 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 20622 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 20634 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 20718 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 20724 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 20733 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 20812 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 20814 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 20823 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 20848 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 20879 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 20945 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 20965 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 20978 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 20989 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 20990 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 20996 | 1 | — | 0280-samples-for-the-graphs.js |
| lifeNum | 21054 | 1 | — | 0280-samples-for-the-graphs.js |
| bigCash | 21055 | 1 | — | 0280-samples-for-the-graphs.js |
| smallCash | 21055 | 1 | — | 0280-samples-for-the-graphs.js |
| saved | 21056 | 1 | — | 0280-samples-for-the-graphs.js |
| monthly | 21057 | 1 | — | 0280-samples-for-the-graphs.js |
| braked | 21058 | 1 | — | 0280-samples-for-the-graphs.js |
| dayHours | 21059 | 1 | — | 0280-samples-for-the-graphs.js |
| graphCards | 21096 | 13 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 21110 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 21111 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 21117 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 21141 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 21150 | 22 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 21185 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 21192 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 21195 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 21202 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 21220 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 21227 | 18 | — | 0290-3d-plot-1.js |
| keptLines | 21255 | 6 | — | 0290-3d-plot-1.js |
| hexRgb | 21261 | 1 | — | 0290-3d-plot-1.js |
| build3d | 21262 | 189 | — | 0290-3d-plot-1.js |
| zRange3d | 21452 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 21465 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 21515 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 21523 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 21539 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 21573 | 16 | — | 0290-3d-plot-1.js |
| realHost | 21591 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 21592 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 21599 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 21605 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 21617 | 5 | — | 0290-3d-plot-1.js |
| openReal | 21622 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 21637 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 21656 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 21677 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 21727 | 10 | — | 0290-3d-plot-1.js |
| labText | 21738 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 21741 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 21742 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 21753 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 21768 | 4 | — | 0290-3d-plot-1.js |
| startFill | 21773 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 21792 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 21807 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 21836 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 21838 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 21840 | 1 | — | 0290-3d-plot-1.js |
| digits | 21842 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 21852 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 21856 | 5 | — | 0290-3d-plot-1.js |
| digRound | 21863 | 29 | — | 0290-3d-plot-1.js |
| digText | 21893 | 8 | — | 0290-3d-plot-1.js |
| digPic | 21902 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 21904 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 21906 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 21910 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 21922 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 22002 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 22011 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 22027 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 22034 | 172 | — | 0290-3d-plot-1.js |
| legend3d | 22209 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 22236 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 22265 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 22286 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 22298 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 22311 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 22324 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 22382 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 22385 | 12 | — | 0290-3d-plot-1.js |
| specRims | 22414 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 22492 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 22523 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 22564 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 22609 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 22616 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 22622 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 22631 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 22636 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 22642 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 22643 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 22644 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 22648 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 22649 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 22650 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 22658 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 22710 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 22734 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 22791 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 22821 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 22854 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 22878 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 22885 | 58 | — | 0300-3d-plot-2.js |
| smoothStep | 22944 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 22951 | 177 | — | 0300-3d-plot-2.js |
| matLook | 23162 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 23181 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 23224 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 23227 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 23228 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 23230 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 23234 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 23240 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 23355 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 23404 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 23424 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 23559 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 23572 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 23629 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 23750 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 23915 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 23958 | 196 | EXPT | 0310-3d-plot-3.js |
| startGrow | 24159 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 24180 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 24182 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 24193 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 24212 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 24243 | 1 | — | 0310-3d-plot-3.js |
| pp | 24245 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 24248 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 24255 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 24265 | 5 | — | 0310-3d-plot-3.js |
| earClip | 24272 | 32 | — | 0310-3d-plot-3.js |
| revolve | 24310 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 24350 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 24358 | 5 | — | 0310-3d-plot-3.js |
| extrude | 24365 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 24395 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 24397 | 5 | — | 0310-3d-plot-3.js |
| headPts | 24404 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 24421 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 24435 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 24510 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 24625 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 24695 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 24724 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 24777 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 24802 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 24861 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 24873 | 251 | — | 0310-3d-plot-3.js |
| modelData | 25125 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 25129 | 786 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 25916 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 25929 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 25950 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 25981 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 26201 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 26202 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 26204 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 26213 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 26214 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 26218 | 6 | — | 0330-shapes-area-length-volume.js |
| headVolume | 26226 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 26227 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 26233 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 26244 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 26245 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 26258 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 26291 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 26305 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 26325 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 26348 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 26372 | 17 | — | 0330-shapes-area-length-volume.js |
| carlsonG | 26392 | 16 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 26409 | 4 | — | 0330-shapes-area-length-volume.js |
| geoNumber | 26414 | 4 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 26420 | 12 | — | 0330-shapes-area-length-volume.js |
| ellipsePerimeterNum | 26434 | 1 | — | 0330-shapes-area-length-volume.js |
| thinEllipse | 26435 | 10 | — | 0330-shapes-area-length-volume.js |
| tankTop | 26460 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 26486 | 11 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 26500 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 26524 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 26537 | 24 | — | 0330-shapes-area-length-volume.js |
| openShapes | 26564 | 534 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 27108 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 27114 | 1 | — | 0340-solid-from-a-profile.js |
| pfRises | 27118 | 1 | — | 0340-solid-from-a-profile.js |
| pfDec | 27119 | 1 | — | 0340-solid-from-a-profile.js |
| pfFrom | 27120 | 5 | — | 0340-solid-from-a-profile.js |
| pfPoints | 27126 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 27145 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 27203 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 27207 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 27213 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 27221 | 13 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 27234 | 202 | — | 0340-solid-from-a-profile.js |
| openStlSheet | 27439 | 50 | sheetResolve | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 27496 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 27499 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 27502 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 27503 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 27504 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 27530 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 27537 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 27549 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 27558 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 27578 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 27601 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 27607 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 27611 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 27630 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 27668 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 27712 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 27746 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 27748 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 27749 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 27755 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 27757 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 27769 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 27782 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 27794 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 27805 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 27824 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 27837 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 27859 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 27866 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 27878 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 27883 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 27928 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 27956 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 27971 | 35 | — | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 28019 | 247 | — | 0370-volume-from-measured-values.js |
| showSphere | 28267 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 28292 | 14 | — | 0380-user-definitions.js |
| noteNames | 28307 | 10 | — | 0380-user-definitions.js |
| saveDefinition | 28326 | 8 | — | 0380-user-definitions.js |
| noArgument | 28335 | 1 | — | 0380-user-definitions.js |
| savedForm | 28337 | 5 | — | 0380-user-definitions.js |
| defineAgain | 28342 | 30 | — | 0380-user-definitions.js |
| renameDef | 28376 | 9 | — | 0380-user-definitions.js |
| keepSaved | 28387 | 5 | — | 0380-user-definitions.js |
| defsNow | 28437 | 4 | — | 0380-user-definitions.js |
| definitionBack | 28443 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 28459 | 1 | — | 0380-user-definitions.js |
| openDefs | 28460 | 154 | — | 0380-user-definitions.js |
| updateVarsBtn | 28615 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 28623 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 28642 | 9 | — | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 28677 | 1 | — | 0400-history-search-selection.js |
| foundLines | 28688 | 1 | — | 0400-history-search-selection.js |
| selectFound | 28689 | 5 | — | 0400-history-search-selection.js |
| againFor | 28697 | 1 | — | 0400-history-search-selection.js |
| openHistSearch | 28704 | 6 | — | 0400-history-search-selection.js |
| closeHistSearch | 28711 | 8 | histQuery | 0400-history-search-selection.js |
| filterSoon | 28721 | 4 | — | 0400-history-search-selection.js |
| filterHistory | 28725 | 27 | — | 0400-history-search-selection.js |
| fitSelBar | 28773 | 9 | — | 0400-history-search-selection.js |
| openHistSelect | 28785 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 28806 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 28818 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 28831 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 28844 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 28845 | 32 | — | 0400-history-search-selection.js |
| selKey | 28882 | 1 | — | 0400-history-search-selection.js |
| selJudge | 28883 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 28907 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 28932 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 28940 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 28969 | 6 | — | 0400-history-search-selection.js |
| sameUnit | 28976 | 12 | — | 0400-history-search-selection.js |
| numbersOf | 28990 | 15 | — | 0400-history-search-selection.js |
| putSum | 29006 | 35 | — | 0400-history-search-selection.js |
| selMore | 29041 | 37 | — | 0400-history-search-selection.js |
| numbersTo | 29079 | 5 | — | 0400-history-search-selection.js |
| copySelected | 29084 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 29096 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 29097 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 29113 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 29122 | 24 | — | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 29160 | 12 | — | 0410-memory-keys.js |
| memDecimal | 29174 | 7 | — | 0410-memory-keys.js |
| showMemory | 29181 | 12 | — | 0410-memory-keys.js |
| memOp | 29199 | 19 | memory | 0410-memory-keys.js |
| unitNow | 29219 | 1 | — | 0410-memory-keys.js |
| memRecall | 29228 | 3 | — | 0410-memory-keys.js |
| memAdd | 29233 | 28 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS_251 | 29307 | 5 | — | 0420-what-is-new.js |
| NEWS_25 | 29312 | 13 | — | 0420-what-is-new.js |
| NEWS_24 | 29327 | 17 | — | 0420-what-is-new.js |
| NEWS_231 | 29345 | 15 | — | 0420-what-is-new.js |
| NEWS_23 | 29360 | 17 | — | 0420-what-is-new.js |
| NEWS_221 | 29377 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 29382 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 29399 | 9 | — | 0420-what-is-new.js |
| newsOlder | 29409 | 5 | — | 0420-what-is-new.js |
| CARDS | 29416 | 10 | — | 0420-what-is-new.js |
| tryTextbook | 29427 | 5 | — | 0420-what-is-new.js |
| closeNews | 29434 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 29435 | 29 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 29479 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 29502 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 29503 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 29506 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 29517 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 29519 | 4 | — | 0430-display-digits-per-screen.js |
| deviceRegion | 29547 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 29553 | 7 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 29561 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 29566 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 29575 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 29625 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 29627 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 29643 | 6 | — | 0430-display-digits-per-screen.js |
| ruleDigits | 29653 | 7 | — | 0430-display-digits-per-screen.js |
| digitsMark | 29663 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| leastWhy | 29671 | 1 | — | 0430-display-digits-per-screen.js |
| fmtDigits | 29673 | 13 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 29694 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 29716 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 29734 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 29743 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 29760 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 29763 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 29769 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 29778 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 29788 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 29799 | 22 | — | 0430-display-digits-per-screen.js |
| roundedResult | 29824 | 4 | — | 0430-display-digits-per-screen.js |
| roundedSigns | 29828 | 5 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 29835 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 29856 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 29857 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 29871 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 29877 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 29883 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 29898 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 30002 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 30009 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 30037 | 4 | — | 0440-everyday-calculations.js |
| readBox | 30043 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 30052 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 30059 | 4 | — | 0440-everyday-calculations.js |
| monthsOf | 30066 | 1 | — | 0440-everyday-calculations.js |
| decOf | 30072 | 3 | — | 0440-everyday-calculations.js |
| decShown | 30077 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 30082 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 30083 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 30084 | 7 | — | 0440-everyday-calculations.js |
| numBox | 30093 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 30098 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 30109 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 30116 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 30140 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 30143 | 12 | — | 0440-everyday-calculations.js |
| notNumber | 30157 | 1 | — | 0440-everyday-calculations.js |
| oddBox | 30158 | 4 | — | 0440-everyday-calculations.js |
| toolSaved | 30167 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 30198 | 1 | — | 0440-everyday-calculations.js |
| taxRates | 30208 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 30213 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 30216 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 30219 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 30223 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 30234 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 30253 | 252 | — | 0440-everyday-calculations.js |
| showTable | 30507 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 30524 | 1 | — | 0440-everyday-calculations.js |
| csvText | 30526 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 30534 | 3 | — | 0440-everyday-calculations.js |
| linesOfCsv | 30538 | 7 | — | 0440-everyday-calculations.js |
| csvKeys | 30545 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 30554 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 30561 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 30568 | 14 | — | 0440-everyday-calculations.js |
| ROUNDING | 30591 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 30592 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 30596 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 30608 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 30622 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 30684 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 30717 | 79 | — | 0440-everyday-calculations.js |
| splitExact | 30804 | 13 | — | 0440-everyday-calculations.js |
| moneyExamples | 30821 | 4 | — | 0440-everyday-calculations.js |
| amountSaid | 30826 | 6 | — | 0440-everyday-calculations.js |
| openSplitTool | 30832 | 33 | — | 0440-everyday-calculations.js |
| fxOf | 30870 | 1 | — | 0440-everyday-calculations.js |
| fxMul | 30872 | 1 | — | 0440-everyday-calculations.js |
| fxPow | 30874 | 1 | — | 0440-everyday-calculations.js |
| fxRoot12 | 30877 | 6 | — | 0440-everyday-calculations.js |
| bigMoney | 30884 | 1 | — | 0440-everyday-calculations.js |
| grown | 30887 | 1 | — | 0440-everyday-calculations.js |
| openLoanTool | 30892 | 111 | — | 0440-everyday-calculations.js |
| yearLabel | 31006 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 31008 | 34 | — | 0440-everyday-calculations.js |
| investLine | 31048 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 31055 | 1 | — | 0445-everyday-calculations-2.js |
| money | 31057 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 31058 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 31060 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 31060 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 31062 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 31064 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 31067 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 31071 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 31071 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 31073 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 31074 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 31075 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 31077 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 31079 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 31092 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 31096 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 31097 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 31101 | 57 | — | 0445-everyday-calculations-2.js |
| buyParts | 31161 | 8 | — | 0445-everyday-calculations-2.js |
| buyLine | 31169 | 7 | — | 0445-everyday-calculations-2.js |
| buyLines | 31176 | 10 | — | 0445-everyday-calculations-2.js |
| buyPairs | 31191 | 63 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 31255 | 93 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 31354 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 31428 | 49 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 31479 | 76 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 31556 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 31600 | 10 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 31610 | 58 | — | 0445-everyday-calculations-2.js |
| eraOf | 31672 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 31679 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 31681 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 31701 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 31702 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 31703 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 31705 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 31708 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 31709 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 31755 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 31770 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 31774 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 31780 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 31786 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| CONV_KINDS | 31833 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 31849 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 31851 | 5 | — | 0460-statistics-1.js |
| statNum | 31857 | 12 | — | 0460-statistics-1.js |
| statNumAll | 31872 | 5 | — | 0460-statistics-1.js |
| statVal | 31881 | 4 | — | 0460-statistics-1.js |
| statPlain | 31893 | 3 | — | 0460-statistics-1.js |
| statTextTo | 31904 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 31916 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 31928 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 31941 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 31948 | 4 | — | 0460-statistics-1.js |
| statMedian | 31958 | 1 | — | 0460-statistics-1.js |
| statSum | 31962 | 5 | — | 0460-statistics-1.js |
| statDevs | 31969 | 4 | — | 0460-statistics-1.js |
| statOne | 31974 | 17 | — | 0460-statistics-1.js |
| allSame | 31994 | 1 | — | 0460-statistics-1.js |
| statLine | 31997 | 17 | — | 0460-statistics-1.js |
| statR2 | 32017 | 9 | — | 0460-statistics-1.js |
| statModels | 32027 | 112 | — | 0460-statistics-1.js |
| NOTE_EX | 32152 | 5 | — | 0460-statistics-1.js |
| noteAmount | 32166 | 1 | — | 0460-statistics-1.js |
| notePut | 32167 | 1 | — | 0460-statistics-1.js |
| noteSum | 32168 | 1 | — | 0460-statistics-1.js |
| cellPut | 32171 | 1 | — | 0460-statistics-1.js |
| cellSum | 32172 | 1 | — | 0460-statistics-1.js |
| noteExpand | 32173 | 21 | — | 0460-statistics-1.js |
| slipKey | 32222 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 32224 | 155 | — | 0460-statistics-1.js |
| importDecode | 32396 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 32414 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 32435 | 7 | — | 0460-statistics-1.js |
| importParse | 32443 | 33 | — | 0460-statistics-1.js |
| importFailText | 32476 | 12 | — | 0460-statistics-1.js |
| messageSheet | 32490 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 32505 | 74 | statImport | 0460-statistics-1.js |
| openImportFile | 32581 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 32605 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 32611 | 2 | — | 0460-statistics-1.js |
| noteWord | 32615 | 1 | — | 0460-statistics-1.js |
| noteUses | 32617 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 32631 | 708 | statImport | 0460-statistics-1.js |
| statLgamma | 33344 | 9 | — | 0470-statistics-2.js |
| DISTS | 33354 | 7 | — | 0470-statistics-2.js |
| distCheck | 33363 | 7 | — | 0470-statistics-2.js |
| distPdf | 33371 | 14 | — | 0470-statistics-2.js |
| distMoments | 33406 | 7 | — | 0470-statistics-2.js |
| distRange | 33413 | 8 | — | 0470-statistics-2.js |
| distExpr | 33427 | 14 | — | 0470-statistics-2.js |
| chisqQuantile | 33442 | 12 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 33462 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 33505 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 33533 | 15 | — | 0470-statistics-2.js |
| niceTicks | 33549 | 8 | — | 0470-statistics-2.js |
| tickNum | 33557 | 1 | — | 0470-statistics-2.js |
| binStep | 33561 | 10 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 33572 | 1 | — | 0470-statistics-2.js |
| fitLocked | 33574 | 1 | — | 0470-statistics-2.js |
| statsNow | 33580 | 1 | — | 0470-statistics-2.js |
| statsWith | 33587 | 7 | — | 0470-statistics-2.js |
| statOneDec | 33599 | 20 | — | 0470-statistics-2.js |
| statSqrt | 33622 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 33636 | 752 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| fuelAsk | 34392 | 4 | — | 0470-statistics-2.js |
| fuelQuot | 34398 | 5 | — | 0470-statistics-2.js |
| unitKind | 34416 | 1 | — | 0470-statistics-2.js |
| convUnits | 34419 | 1 | — | 0470-statistics-2.js |
| unitShort | 34421 | 1 | — | 0470-statistics-2.js |
| unitName | 34423 | 1 | — | 0470-statistics-2.js |
| unitMeasures | 34425 | 1 | — | 0470-statistics-2.js |
| unitKindName | 34426 | 1 | — | 0470-statistics-2.js |
| unitGroup | 34428 | 1 | — | 0470-statistics-2.js |
| unitBeside | 34430 | 4 | — | 0470-statistics-2.js |
| plainText | 34440 | 1 | — | 0470-statistics-2.js |
| currencyPlaces | 34442 | 6 | — | 0470-statistics-2.js |
| currencySign | 34449 | 6 | — | 0470-statistics-2.js |
| currencyOtherSigns | 34456 | 5 | — | 0470-statistics-2.js |
| unitFlag | 34462 | 1 | — | 0470-statistics-2.js |
| usualUnits | 34464 | 2 | — | 0470-statistics-2.js |
| lastUnits | 34467 | 1 | — | 0470-statistics-2.js |
| unitParts | 34469 | 13 | — | 0470-statistics-2.js |
| unitWords | 34483 | 1 | — | 0470-statistics-2.js |
| unitFind | 34485 | 21 | — | 0470-statistics-2.js |
| pickUnit | 34507 | 33 | — | 0470-statistics-2.js |
| openConverter | 34542 | 5 | — | 0470-statistics-2.js |
| convertPane | 34554 | 6 | — | 0470-statistics-2.js |
| buildConverter | 34561 | 260 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolMatches | 35025 | 7 | — | 0480-tools-1.js |
| toolTexts | 35037 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 35050 | 1 | — | 0480-tools-1.js |
| loadIT0 | 35059 | 4 | — | 0480-tools-1.js |
| toolMoment | 35068 | 1 | — | 0480-tools-1.js |
| toolCopy | 35069 | 1 | — | 0480-tools-1.js |
| toolKeep | 35070 | 1 | — | 0480-tools-1.js |
| toolMemo | 35072 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 35073 | 1 | — | 0480-tools-1.js |
| itApi | 35074 | 8 | — | 0480-tools-1.js |
| loadCAD | 35083 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 35089 | 4 | — | 0480-tools-1.js |
| cadApi | 35093 | 12 | — | 0480-tools-1.js |
| openCAD | 35105 | 4 | — | 0480-tools-1.js |
| pickCad | 35111 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 35136 | 8 | — | 0480-tools-1.js |
| cadArrived | 35144 | 26 | — | 0480-tools-1.js |
| loadAR | 35171 | 1 | — | 0480-tools-1.js |
| loadAR0 | 35174 | 4 | — | 0480-tools-1.js |
| arApi | 35180 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 35187 | 3 | — | 0480-tools-1.js |
| loadTech | 35193 | 4 | — | 0480-tools-1.js |
| jsonOf | 35197 | 1 | — | 0480-tools-1.js |
| techApi | 35198 | 23 | — | 0480-tools-1.js |
| openTech | 35221 | 3 | — | 0480-tools-1.js |
| openToolLine | 35225 | 1 | — | 0480-tools-1.js |
| itKindOf | 35230 | 17 | — | 0480-tools-1.js |
| itWork | 35247 | 4 | — | 0480-tools-1.js |
| itPreview | 35252 | 8 | — | 0480-tools-1.js |
| itCommit | 35261 | 13 | — | 0480-tools-1.js |
| updateItBand | 35277 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 35293 | 3 | — | 0480-tools-1.js |
| useTool | 35296 | 12 | — | 0480-tools-1.js |
| toolRow | 35308 | 5 | — | 0480-tools-1.js |
| openTools | 35314 | 61 | — | 0480-tools-1.js |
| PH_CATS | 35384 | 2 | — | 0480-tools-1.js |
| PV | 35387 | 23 | — | 0480-tools-1.js |
| PHYS | 35412 | 146 | — | 0480-tools-1.js |
| typedSig | 35560 | 8 | — | 0480-tools-1.js |
| sigRound | 35572 | 17 | — | 0480-tools-1.js |
| unitShow | 35590 | 1 | — | 0480-tools-1.js |
| supNum | 35591 | 1 | — | 0480-tools-1.js |
| unitDim | 35594 | 8 | — | 0480-tools-1.js |
| closedExpr | 35605 | 1 | — | 0480-tools-1.js |
| physValue | 35606 | 16 | — | 0480-tools-1.js |
| physParse | 35623 | 6 | — | 0480-tools-1.js |
| physAsk | 35642 | 1 | — | 0480-tools-1.js |
| physGate | 35644 | 25 | — | 0480-tools-1.js |
| physSolve | 35669 | 52 | — | 0480-tools-1.js |
| openPhysicsTool | 35721 | 189 | — | 0480-tools-1.js |
| PR_UNITS | 35918 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 35919 | 1 | — | 0480-tools-1.js |
| prRng | 35922 | 5 | — | 0480-tools-1.js |
| prGcd | 35927 | 1 | — | 0480-tools-1.js |
| prQ | 35928 | 1 | — | 0480-tools-1.js |
| prQtext | 35929 | 1 | — | 0480-tools-1.js |
| prPoly | 35932 | 9 | — | 0480-tools-1.js |
| prMake | 35942 | 75 | — | 0480-tools-1.js |
| prSteps | 36018 | 1 | — | 0480-tools-1.js |
| prAsk | 36019 | 6 | — | 0480-tools-1.js |
| prAnswer | 36026 | 8 | — | 0480-tools-1.js |
| prParts | 36035 | 7 | — | 0480-tools-1.js |
| prJudge | 36043 | 23 | — | 0480-tools-1.js |
| prHint | 36067 | 11 | — | 0480-tools-1.js |
| prRedo | 36078 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 36079 | 1 | — | 0480-tools-1.js |
| prRedoDel | 36080 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 36084 | 2 | — | 0480-tools-1.js |
| prIsIT | 36086 | 1 | — | 0480-tools-1.js |
| prSub | 36087 | 1 | — | 0480-tools-1.js |
| prGroup4 | 36088 | 1 | — | 0480-tools-1.js |
| prMakeIT | 36089 | 76 | — | 0480-tools-1.js |
| prAskIT | 36165 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 36191 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 36203 | 18 | — | 0480-tools-1.js |
| prHintIT | 36222 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 36250 | 32 | — | 0480-tools-1.js |
| itGoName | 36398 | 6 | — | 0490-tools-2.js |
| itGo | 36404 | 4 | — | 0490-tools-2.js |
| itIndexInto | 36409 | 23 | — | 0490-tools-2.js |
| openITIndex | 36432 | 12 | — | 0490-tools-2.js |
| prPrintPage | 36446 | 13 | — | 0490-tools-2.js |
| prPrint | 36459 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 36469 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 36579 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 36663 | 1 | — | 0490-tools-2.js |
| cardOf | 36672 | 1 | — | 0490-tools-2.js |
| levelName | 36673 | 1 | — | 0490-tools-2.js |
| openLearn | 36674 | 31 | — | 0490-tools-2.js |
| cardGraph | 36706 | 37 | — | 0490-tools-2.js |
| cardExample | 36747 | 18 | — | 0490-tools-2.js |
| cardSection | 36765 | 1 | — | 0490-tools-2.js |
| symLearned | 36782 | 1 | — | 0490-tools-2.js |
| symDictInto | 36783 | 25 | — | 0490-tools-2.js |
| symExample | 36812 | 7 | — | 0490-tools-2.js |
| symSlider | 36820 | 28 | — | 0490-tools-2.js |
| openSymCard | 36849 | 25 | — | 0490-tools-2.js |
| openSymPractice | 36876 | 33 | — | 0490-tools-2.js |
| openCard | 36910 | 35 | — | 0490-tools-2.js |
| autoArgs | 36946 | 1 | — | 0490-tools-2.js |
| openAutoCard | 36947 | 27 | — | 0490-tools-2.js |
| keyWhere | 36978 | 8 | — | 0490-tools-2.js |
| howShown | 36986 | 1 | — | 0490-tools-2.js |
| howGo | 36987 | 1 | — | 0490-tools-2.js |
| howRow | 36988 | 9 | — | 0490-tools-2.js |
| cardForLine | 36998 | 24 | — | 0490-tools-2.js |
| cardKeys | 37023 | 1 | — | 0490-tools-2.js |
| cardHow | 37028 | 7 | — | 0490-tools-2.js |
| lsE | 37036 | 1 | — | 0490-tools-2.js |
| lsS | 37037 | 1 | — | 0490-tools-2.js |
| ownText | 37039 | 1 | — | 0490-tools-2.js |
| lessonFill | 37050 | 10 | — | 0490-tools-2.js |
| prHow | 37062 | 1 | — | 0490-tools-2.js |
| unitSheet | 37065 | 10 | — | 0490-tools-2.js |
| newestLine | 37078 | 1 | — | 0490-tools-2.js |
| openToolId | 37079 | 1 | — | 0490-tools-2.js |
| open3dTry | 37081 | 7 | — | 0490-tools-2.js |
| needLine | 37088 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 37089 | 36 | — | 0490-tools-2.js |
| openAppCard | 37125 | 9 | — | 0490-tools-2.js |
| ownFormulas | 37144 | 4 | — | 0490-tools-2.js |
| openAreaTool | 37149 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 37157 | 7 | — | 0490-tools-2.js |
| TYPED_FORMS | 37167 | 22 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 37201 | 8 | — | 0500-lists.js |
| openLists | 37209 | 6 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 37233 | 2 | — | 0510-result-actions.js |
| copyActs | 37235 | 1 | — | 0510-result-actions.js |
| valueSheet | 37236 | 6 | — | 0510-result-actions.js |
| resultSheet | 37250 | 11 | — | 0510-result-actions.js |
| shownToEngine | 37263 | 7 | — | 0510-result-actions.js |
| keepResult | 37278 | 8 | — | 0510-result-actions.js |
| keepResultLine | 37288 | 51 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| settingsSearch | 37472 | 24 | — | 0520-settings.js |
| openSettings | 37496 | 209 | S, lastSaved | 0520-settings.js |
| settingsChanged | 37705 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| chipNeeded | 37747 | 1 | — | 0520-settings.js |
| updateChips | 37748 | 12 | — | 0520-settings.js |
| fitBar | 37768 | 6 | — | 0520-settings.js |
| fitEntry | 37794 | 33 | — | 0520-settings.js |
| fieldInSight | 37829 | 6 | — | 0520-settings.js |
| setPrecisionNow | 37839 | 10 | — | 0520-settings.js |
| precisionOther | 37850 | 6 | — | 0520-settings.js |
| cycle | 37856 | 7 | — | 0520-settings.js |
| quickNow | 37867 | 1 | — | 0520-settings.js |
| quickSheet | 37868 | 21 | sheetResolve | 0520-settings.js |
| setQuick | 37890 | 6 | — | 0520-settings.js |
| saveSettings | 37901 | 7 | lastSaved | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 37919 | 5 | — | 0530-about.js |
| shareApp | 37925 | 6 | — | 0530-about.js |
| sendFeedback | 37933 | 9 | — | 0530-about.js |
| openAbout | 37942 | 53 | — | 0530-about.js |
| loadLicenses | 37996 | 10 | — | 0530-about.js |
| openLicenses | 38006 | 25 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 38035 | 1 | — | 0540-pro.js |
| proPrompt | 38041 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 38078 | 5 | — | 0540-pro.js |
| openTerms | 38086 | 1 | — | 0540-pro.js |
| cautionLine | 38092 | 4 | — | 0540-pro.js |
| joinSentences | 38097 | 4 | — | 0540-pro.js |
| PRO_FIXED | 38102 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 38114 | 1 | — | 0540-pro.js |
| PRO_LINE | 38116 | 24 | — | 0540-pro.js |
| PRO_INFO | 38141 | 32 | — | 0540-pro.js |
| proFeatures | 38177 | 7 | — | 0540-pro.js |
| proIco | 38207 | 6 | — | 0540-pro.js |
| freeFeatures | 38214 | 6 | — | 0540-pro.js |
| openPro | 38220 | 7 | — | 0540-pro.js |
| proStrip | 38231 | 18 | — | 0540-pro.js |
| fillPro | 38249 | 78 | — | 0540-pro.js |
| buyPro | 38327 | 4 | — | 0540-pro.js |
| restorePro | 38331 | 5 | — | 0540-pro.js |
| proChanged | 38337 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 38353 | 30 | — | 0550-export.js |
| plainNumber | 38388 | 4 | — | 0550-export.js |
| clearHistImport | 38400 | 4 | histImport | 0550-export.js |
| importHistory | 38404 | 6 | histImport | 0550-export.js |
| csvContext | 38425 | 6 | — | 0550-export.js |
| readContext | 38431 | 13 | — | 0550-export.js |
| mapSnapshot | 38444 | 1 | — | 0550-export.js |
| fitFormOk | 38449 | 1 | — | 0550-export.js |
| histArith | 38450 | 1 | — | 0550-export.js |
| histValueOk | 38451 | 1 | — | 0550-export.js |
| saysExact | 38454 | 1 | — | 0550-export.js |
| keptValueOk | 38455 | 1 | — | 0550-export.js |
| histDec | 38463 | 1 | — | 0550-export.js |
| histValueCell | 38482 | 1 | — | 0550-export.js |
| histSolFits | 38485 | 9 | — | 0550-export.js |
| histValueFits | 38497 | 21 | — | 0550-export.js |
| histToolFromFile | 38522 | 15 | — | 0550-export.js |
| exprForm | 38541 | 1 | — | 0550-export.js |
| histKeyExpr | 38542 | 1 | — | 0550-export.js |
| histFromComma | 38544 | 7 | — | 0550-export.js |
| histFromFile | 38555 | 6 | — | 0550-export.js |
| histExprFromFile | 38564 | 4 | — | 0550-export.js |
| histMinute | 38570 | 1 | — | 0550-export.js |
| histFileSame | 38583 | 23 | — | 0550-export.js |
| histAnswerKey | 38609 | 6 | — | 0550-export.js |
| histSameLine | 38618 | 2 | — | 0550-export.js |
| renumberRead | 38624 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 38639 | 6 | — | 0550-export.js |
| parseHistoryFile | 38646 | 102 | — | 0550-export.js |
| histCsvKey | 38774 | 1 | — | 0550-export.js |
| readHistoryFile | 38783 | 85 | histPinned | 0550-export.js |
| historyFileText | 38872 | 1 | — | 0550-export.js |
| exportHistory | 38875 | 18 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 38899 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 38904 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 38912 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 38922 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 38928 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 38937 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 38955 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 38985 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 39008 | 7 | — | 0560-quick-ways-into-the.js |
| saveText | 39020 | 11 | savingWhat | 0560-quick-ways-into-the.js |
| fileSaved | 39031 | 15 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 39072 | 7 | — | 0570-back-pause.js |
| resetKeys | 39083 | 5 | — | 0570-back-pause.js |
| resetSheet | 39088 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 39113 | 12 | — | 0570-back-pause.js |
| undoReady | 39127 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 39131 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 39133 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 39136 | 7 | — | 0570-back-pause.js |
| resetAll | 39143 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 39173 | 5 | — | 0570-back-pause.js |
| putBackDefs | 39182 | 23 | — | 0570-back-pause.js |
| defsOf | 39205 | 1 | — | 0570-back-pause.js |
| namesGone | 39207 | 10 | — | 0570-back-pause.js |
| putBackLater | 39220 | 7 | — | 0570-back-pause.js |
| lostSheet | 39229 | 10 | — | 0570-back-pause.js |
| resetUndo | 39239 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 39300 | 7 | — | 0570-back-pause.js |
| backupPartOf | 39309 | 4 | — | 0570-back-pause.js |
| plainObj | 39313 | 1 | — | 0570-back-pause.js |
| keptInner | 39315 | 1 | — | 0570-back-pause.js |
| nameOk | 39317 | 1 | — | 0570-back-pause.js |
| textOk | 39318 | 1 | — | 0570-back-pause.js |
| defVarOk | 39319 | 1 | — | 0570-back-pause.js |
| defFuncOk | 39320 | 1 | — | 0570-back-pause.js |
| symIdsOk | 39323 | 2 | — | 0570-back-pause.js |
| backupValue | 39326 | 57 | — | 0570-back-pause.js |
| backupCheck | 39386 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 39435 | 4 | — | 0570-back-pause.js |
| utf8Size | 39460 | 10 | — | 0570-back-pause.js |
| megabytes | 39470 | 1 | — | 0570-back-pause.js |
| groupedInt | 39471 | 1 | — | 0570-back-pause.js |
| backupOver | 39473 | 35 | — | 0570-back-pause.js |
| backupData | 39509 | 24 | — | 0570-back-pause.js |
| backupExport | 39533 | 31 | — | 0570-back-pause.js |
| backupSaved | 39565 | 12 | — | 0570-back-pause.js |
| backupImportPick | 39579 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 39597 | 13 | — | 0570-back-pause.js |
| backupArrived | 39611 | 7 | — | 0570-back-pause.js |
| backupSheet | 39619 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 39649 | 1 | — | 0570-back-pause.js |
| defineEach | 39651 | 13 | — | 0570-back-pause.js |
| backupApply | 39664 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 39715 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 39716 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 39749 | 3 | — | 0580-boot.js |
| activeSkin | 39752 | 1 | — | 0580-boot.js |
| skinFace | 39754 | 6 | — | 0580-boot.js |
| openSettingAt | 39761 | 8 | — | 0580-boot.js |
| openThemes | 39770 | 5 | — | 0580-boot.js |
| closeSkinTip | 39780 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 39781 | 21 | skinTip | 0580-boot.js |
| tellBars | 39805 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 39815 | 7 | — | 0580-boot.js |
| addKeyHint | 39823 | 4 | — | 0580-boot.js |
| syncKeyHints | 39827 | 6 | — | 0580-boot.js |
| fitKeyHints | 39835 | 13 | — | 0580-boot.js |
| applyTheme | 39849 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 39880 | 18 | ratesTime | 0580-boot.js |
| localizeStatic | 39905 | 18 | — | 0580-boot.js |
| chooseLanguage | 39926 | 5 | — | 0580-boot.js |
| langAutoLabel | 39932 | 5 | — | 0580-boot.js |
| langAutoNote | 39937 | 1 | — | 0580-boot.js |
| setLanguage | 39938 | 27 | — | 0580-boot.js |
| laterScript | 39994 | 23 | — | 0580-boot.js |
| holdTaps | 40019 | 18 | — | 0580-boot.js |
| readKatex | 40038 | 19 | — | 0580-boot.js |
| wordsMoved | 40061 | 7 | — | 0580-boot.js |
| afterStart | 40068 | 1 | — | 0580-boot.js |
| boot | 40069 | 38 | — | 0580-boot.js |
| startEngine | 40109 | 1 | engineTry | 0580-boot.js |
| tryEngine | 40111 | 47 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
| bootInTwo | 40158 | 7 | — | 0580-boot.js |
