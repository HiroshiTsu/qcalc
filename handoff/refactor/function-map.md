# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 40,067、ページの関数の一番上の関数 1,843、共有の変数（let）119。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 25121 | 786 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 33514 | 752 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 32509 | 708 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 26556 | 534 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5979 | 270 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| buildConverter | 34439 | 260 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| modelOverlay | 24865 | 251 | 3D plot | 0310-3d-plot-3.js |
| openSections | 28011 | 247 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| simpleTool | 30240 | 244 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openPlot | 15144 | 213 | sliders (1.15.0) | 0190-sliders.js |
| openSettings | 37371 | 209 | settings | 0520-settings.js |
| curveSolidShape | 18570 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 27226 | 202 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 23950 | 196 | 3D plot | 0310-3d-plot-3.js |
| openWhole | 9975 | 189 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 21254 | 189 | 3D plot | 0290-3d-plot-1.js |
| openPhysicsTool | 35599 | 189 | tools | 0480-tools-1.js |
| surfacePaint | 22943 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 22026 | 172 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 18793 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| applyHistEdit | 12514 | 161 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| liquidMesh | 23742 | 161 | 3D plot | 0300-3d-plot-2.js |
| notePasteRead | 32102 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 28452 | 154 | user definitions | 0380-user-definitions.js |
| buildVolume3d | 19357 | 147 | volume (3D graph) | 0260-volume.js |
| PHYS | 35290 | 146 | tools | 0480-tools-1.js |
| revShells | 18049 | 145 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| buildRevolution | 18313 | 143 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| casTry | 5277 | 142 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| setupPlotGestures | 15864 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 12684 | 20 | 18 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| editTarget | 2911 | 17 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| histPinned | 1955 | 7 | 9 | addToolLine, commitWork, keepResultLine, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| histNo | 1776 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 11716 | 39 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1962 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2472 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| ratesTime | 28633 | 5 | 3 | autoUpdateRates, openRates, tryEngine |
| olderLeft | 9102 | 4 | 3 | commitWork, drawOlder, renderHistory |
| selLast | 28772 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 32381 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1959 | 63 | 2 | keepLine, releaseKept |
| histSel | 1936 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1964 | 8 | 2 | liveCell, liveCellOff |
| page | 2240 | 8 | 2 | setPage, settingsChanged |
| sugData | 13875 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1938 | 5 | 2 | memAdd, memOp |
| backupTip | 39590 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1936 | 4 | 2 | closeNews, showNews |
| fromBand | 1965 | 4 | 2 | hideFromBand, showFromBand |
| committing | 5901 | 4 | 2 | commit, commitWork |
| stopping | 5901 | 4 | 2 | commit, commitWork |
| ansLater | 584 | 3 | 2 | ansAgain, ansBack |
| skinTip | 39655 | 3 | 2 | closeSkinTip, maybeSkinTip |
| toastTimer | 352 | 2 | 2 | hideToast, toast |
| liveComposing | 1964 | 2 | 2 | liveCell, liveCellOff |
| refitT | 917 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 1003 | 1 | 2 | openSettings, saveSettings |
| previewAgain | 3721 | 1 | 2 | runPreview, stopPreview |
| commitWaiting | 5901 | 1 | 2 | commitWork, tryEngine |
| nextOpts | 13196 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 13875 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 38271 | 1 | 2 | clearHistImport, importHistory |
| savingWhat | 38895 | 1 | 2 | fileSaved, saveText |
| S | 966 | 80 | 1 | openSettings |
| NF | 1035 | 46 | 1 | applyNumFmt |
| commaMode | 1035 | 32 | 1 | applyNumFmt |
| engineReady | 3721 | 13 | 1 | tryEngine |
| ansNos | 1794 | 10 | 1 | setAnsNos |
| PRO | 1334 | 6 | 1 | proChanged |
| dualKeys | 2472 | 6 | 1 | applyDualKeys |
| rpnKeys | 2427 | 5 | 1 | buildKeypad |
| digitsSeen | 29649 | 4 | 1 | digitsMark |
| histQuery | 1936 | 3 | 1 | closeHistSearch |
| histReveal | 1968 | 3 | 1 | revealHistLine |
| histTouching | 1978 | 3 | 1 | histTouchEnd |
| pinch | 2089 | 3 | 1 | bindPinch |
| engineName | 37783 | 3 | 1 | tryEngine |
| ansFromPage | 594 | 2 | 1 | setAnsFromPage |
| progEl | 2586 | 2 | 1 | progBand |
| rpnEl | 2786 | 2 | 1 | rpnPaint |
| previewTimer | 3721 | 2 | 1 | exprChanged |
| busyTimer | 5901 | 2 | 1 | commitWork |
| flashTimer | 6272 | 2 | 1 | flashRecorded |
| iRad | 16279 | 2 | 1 | computeCurveSolid |
| engineError | 37783 | 2 | 1 | tryEngine |
| heldTimer | 383 | 1 | 1 | heldNote |
| fitScales | 917 | 1 | 1 | applyTextSize |
| tapRef | 1962 | 1 | 1 | insertResult |
| liveRes | 1963 | 1 | 1 | showPreview |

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
| digitSpaces | 1227 | 27 | — | 0050-number-format.js |
| groupedRun | 1257 | 11 | — | 0050-number-format.js |
| barsProblem | 1271 | 5 | — | 0050-number-format.js |
| givenExpr | 1278 | 4 | — | 0050-number-format.js |
| formatProblem | 1283 | 39 | — | 0050-number-format.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| readPro | 1335 | 8 | — | 0060-pro.js |
| proOffered | 1343 | 1 | — | 0060-pro.js |
| hasPro | 1344 | 1 | — | 0060-pro.js |
| proGate | 1415 | 6 | — | 0060-pro.js |
| maxPrecision | 1421 | 1 | — | 0060-pro.js |
| try3dLeft | 1431 | 4 | — | 0060-pro.js |
| can3d | 1435 | 1 | — | 0060-pro.js |
| may3d | 1437 | 1 | — | 0060-pro.js |
| open3dOk | 1439 | 6 | — | 0060-pro.js |
| startTry3d | 1445 | 6 | — | 0060-pro.js |
| endTry3d | 1452 | 7 | — | 0060-pro.js |
| showTry3d | 1459 | 1 | — | 0060-pro.js |
| trycadLeft | 1464 | 1 | — | 0060-pro.js |
| trycadMark | 1468 | 1 | — | 0060-pro.js |
| trycadWasOn | 1469 | 1 | — | 0060-pro.js |
| cadOk | 1470 | 12 | — | 0060-pro.js |
| endTrycad | 1482 | 6 | — | 0060-pro.js |
| left3d | 1490 | 6 | — | 0060-pro.js |
| reviewApi | 1520 | 4 | — | 0060-pro.js |
| reviewRec | 1524 | 1 | — | 0060-pro.js |
| installTime | 1532 | 6 | — | 0060-pro.js |
| reviewWhy | 1539 | 22 | — | 0060-pro.js |
| reviewMoment | 1562 | 6 | — | 0060-pro.js |
| askReview | 1568 | 6 | — | 0060-pro.js |
| reviewNote | 1574 | 1 | — | 0060-pro.js |
| noteUse | 1580 | 5 | — | 0060-pro.js |
| countGoodAnswer | 1585 | 9 | — | 0060-pro.js |
| reviewDone | 1595 | 7 | — | 0060-pro.js |
| decimalsOnly | 1609 | 1 | — | 0060-pro.js |
| withFraction | 1611 | 1 | — | 0060-pro.js |
| optsFor | 1612 | 4 | — | 0060-pro.js |
| addNotes | 1619 | 4 | — | 0060-pro.js |
| exactBeside | 1626 | 4 | — | 0060-pro.js |
| plainerForms | 1630 | 19 | — | 0060-pro.js |
| engineOpts | 1649 | 7 | — | 0060-pro.js |
| timeLimit | 1681 | 3 | — | 0060-pro.js |

### history

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fitHistory | 1699 | 14 | — | 0070-history.js |
| histLineCheck | 1741 | 16 | — | 0070-history.js |
| validAnsNo | 1757 | 1 | — | 0070-history.js |
| histNoOf | 1775 | 1 | — | 0070-history.js |
| numberLines | 1778 | 6 | histNo | 0070-history.js |
| ansSkip | 1793 | 1 | — | 0070-history.js |
| setAnsNos | 1802 | 4 | ansNos | 0070-history.js |
| ansOf | 1808 | 13 | — | 0070-history.js |
| ansFollowHistory | 1823 | 9 | — | 0070-history.js |
| ansOfNow | 1833 | 7 | — | 0070-history.js |
| keepAsAns | 1842 | 15 | — | 0070-history.js |
| ansAgain | 1857 | 22 | ansLater | 0070-history.js |
| ansNowIndex | 1880 | 6 | — | 0070-history.js |
| ansNowAt | 1887 | 6 | — | 0070-history.js |
| toAsk | 1908 | 1 | — | 0070-history.js |
| askUses | 1909 | 16 | — | 0070-history.js |
| saveHistoryNow | 1926 | 1 | — | 0070-history.js |
| trimHistory | 1929 | 6 | — | 0070-history.js |

### elements

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stickEnd | 1988 | 6 | histStickT | 0080-elements-1.js |
| histToEnd | 1994 | 1 | — | 0080-elements-1.js |
| histUser | 1995 | 1 | — | 0080-elements-1.js |
| pinHistHere | 1996 | 1 | histPinned | 0080-elements-1.js |
| markHistScrolled | 2022 | 4 | histScrolled | 0080-elements-1.js |
| histTouchEnd | 2063 | 1 | histDragged, histFlingTill, histTouching, histUserTill | 0080-elements-1.js |
| keepHistEnd | 2069 | 5 | — | 0080-elements-1.js |
| pinchBusy | 2090 | 1 | — | 0080-elements-1.js |
| pinchApply | 2093 | 9 | — | 0080-elements-1.js |
| freezeLong | 2106 | 9 | — | 0080-elements-1.js |
| thawLong | 2115 | 1 | — | 0080-elements-1.js |
| bindPinch | 2116 | 26 | pinch, pinchDone, pinchTipTimer | 0080-elements-1.js |
| varText | 2226 | 1 | — | 0080-elements-1.js |
| makeKey | 2265 | 49 | — | 0080-elements-1.js |
| bindPress | 2317 | 25 | — | 0080-elements-1.js |
| openVarPop | 2345 | 13 | — | 0080-elements-1.js |
| placeVarPop | 2358 | 6 | — | 0080-elements-1.js |
| closeVarPop | 2364 | 1 | — | 0080-elements-1.js |
| symPage | 2368 | 23 | — | 0080-elements-1.js |
| symFindKey | 2393 | 1 | — | 0080-elements-1.js |
| openSymFind | 2394 | 14 | — | 0080-elements-1.js |
| symFields | 2410 | 13 | — | 0080-elements-1.js |
| buildKeypad | 2428 | 40 | naturalRow, rpnKeys | 0080-elements-1.js |
| applyDualKeys | 2474 | 17 | dualKeys, page2 | 0080-elements-1.js |
| compactKeys | 2497 | 1 | — | 0080-elements-1.js |
| applyCompactKeys | 2498 | 12 | — | 0080-elements-1.js |
| setPage | 2510 | 13 | page, page2 | 0080-elements-1.js |
| renderPage | 2523 | 13 | — | 0080-elements-1.js |
| updateToolbar | 2536 | 9 | — | 0080-elements-1.js |
| progOn | 2556 | 1 | — | 0080-elements-1.js |
| progDigitOk | 2557 | 4 | — | 0080-elements-1.js |
| progType | 2562 | 7 | — | 0080-elements-1.js |
| progInt | 2570 | 5 | — | 0080-elements-1.js |
| progParts | 2575 | 11 | — | 0080-elements-1.js |
| progBand | 2587 | 10 | progEl | 0080-elements-1.js |
| progSave | 2597 | 1 | — | 0080-elements-1.js |
| rpnClean | 2613 | 10 | — | 0080-elements-1.js |
| rpnItem | 2624 | 8 | — | 0080-elements-1.js |
| rpnLine | 2633 | 1 | — | 0080-elements-1.js |
| rpnFill | 2635 | 6 | — | 0080-elements-1.js |
| rpnRenumber | 2642 | 7 | — | 0080-elements-1.js |
| rpnAllowed | 2649 | 1 | — | 0080-elements-1.js |
| rpnSave | 2651 | 1 | — | 0080-elements-1.js |
| rpnSnap | 2652 | 1 | — | 0080-elements-1.js |
| rpnKey | 2656 | 7 | — | 0080-elements-1.js |
| rpnArg | 2666 | 14 | — | 0080-elements-1.js |
| rpnWork | 2683 | 8 | commitUnc | 0080-elements-1.js |
| histEditing | 2693 | 1 | — | 0080-elements-1.js |
| rpnTake | 2694 | 16 | — | 0080-elements-1.js |
| rpnOp | 2710 | 25 | — | 0080-elements-1.js |
| rpnEnter | 2735 | 11 | — | 0080-elements-1.js |
| rpnSwap | 2746 | 11 | — | 0080-elements-1.js |
| rpnDrop | 2757 | 6 | — | 0080-elements-1.js |
| rpnUndo | 2763 | 7 | — | 0080-elements-1.js |
| rpnShown | 2774 | 12 | — | 0080-elements-1.js |
| rpnPaint | 2787 | 29 | rpnEl | 0080-elements-1.js |
| fitRpn | 2816 | 1 | — | 0080-elements-1.js |
| openProgKeys | 2819 | 6 | — | 0080-elements-1.js |
| progRefresh | 2826 | 5 | progLast | 0080-elements-1.js |
| progPaint | 2831 | 37 | — | 0080-elements-1.js |
| stepArrow | 2871 | 1 | — | 0080-elements-1.js |
| setExpr | 2903 | 5 | — | 0080-elements-1.js |
| nfOpts | 2912 | 1 | — | 0080-elements-1.js |
| tgt | 2916 | 1 | — | 0080-elements-1.js |
| boxed | 2916 | 1 | — | 0080-elements-1.js |
| targetChanged | 2919 | 1 | — | 0080-elements-1.js |
| boxSelected | 2921 | 1 | — | 0080-elements-1.js |
| stepOver | 2923 | 1 | — | 0080-elements-1.js |
| insert | 2924 | 41 | — | 0080-elements-1.js |
| naturalKey | 2970 | 17 | — | 0080-elements-1.js |
| naturalMove | 2989 | 11 | — | 0080-elements-1.js |
| mlOn | 3008 | 1 | — | 0080-elements-1.js |
| mlSetup | 3018 | 31 | — | 0080-elements-1.js |
| mlTakeFocus | 3049 | 1 | — | 0080-elements-1.js |
| mlDrawn | 3051 | 1 | — | 0080-elements-1.js |
| mlFromField | 3055 | 23 | — | 0080-elements-1.js |
| mlPlain | 3078 | 5 | — | 0080-elements-1.js |
| mlChanged | 3085 | 9 | — | 0080-elements-1.js |
| mlText | 3094 | 1 | — | 0080-elements-1.js |
| mlKeyboard | 3095 | 2 | — | 0080-elements-1.js |
| mlWords | 3098 | 5 | — | 0080-elements-1.js |
| mlInsert | 3104 | 15 | — | 0080-elements-1.js |
| mlAction | 3120 | 8 | — | 0080-elements-1.js |
| action | 3128 | 90 | — | 0080-elements-1.js |
| toggleKeyboard | 3219 | 13 | kbdMinH, kbdW | 0080-elements-1.js |
| fitText | 3333 | 14 | — | 0080-elements-1.js |
| autosize | 3347 | 19 | — | 0080-elements-1.js |
| wrapScroll | 3369 | 7 | — | 0080-elements-1.js |
| wrapWidth | 3376 | 15 | — | 0080-elements-1.js |
| revealX | 3391 | 15 | — | 0080-elements-1.js |
| fitKeyTabs | 3414 | 24 | — | 0085-key-tabs-fit.js |
| lowScreen | 3453 | 1 | — | 0085-key-tabs-fit.js |
| fitLowKeys | 3454 | 19 | — | 0085-key-tabs-fit.js |
| KM_NAMES | 3490 | 1 | — | 0086-key-modes.js |
| kmParen | 3492 | 6 | — | 0086-key-modes.js |
| KM_KEYS | 3498 | 5 | — | 0086-key-modes.js |
| kmBuild | 3503 | 12 | — | 0086-key-modes.js |
| firstModes | 3524 | 5 | — | 0086-key-modes.js |
| kmTitle | 3537 | 1 | — | 0086-key-modes.js |
| kmChoose | 3538 | 5 | — | 0086-key-modes.js |
| kmSet | 3543 | 5 | — | 0086-key-modes.js |
| kmSync | 3549 | 24 | — | 0086-key-modes.js |
| kmLeave | 3574 | 1 | — | 0086-key-modes.js |
| focusExpr | 3575 | 11 | — | 0090-elements-2.js |
| normalizeJa | 3589 | 10 | — | 0090-elements-2.js |
| normalizeExpr | 3609 | 9 | — | 0090-elements-2.js |
| givenRead | 3625 | 61 | — | 0090-elements-2.js |
| stopped | 3687 | 1 | — | 0090-elements-2.js |
| partOnly | 3689 | 14 | — | 0090-elements-2.js |
| leftOver | 3704 | 4 | — | 0090-elements-2.js |
| normalizeField | 3711 | 7 | — | 0090-elements-2.js |
| draftNow | 3723 | 1 | — | 0090-elements-2.js |
| syncTyping | 3764 | 1 | — | 0090-elements-2.js |
| widthsNow | 3769 | 1 | — | 0090-elements-2.js |
| exprChanged | 3772 | 22 | previewTimer | 0090-elements-2.js |
| withoutOpenTo | 3796 | 1 | — | 0090-elements-2.js |
| asRead | 3797 | 1 | — | 0090-elements-2.js |
| treeProblem | 3818 | 30 | — | 0090-elements-2.js |
| isOpen | 3849 | 1 | — | 0090-elements-2.js |
| updateMathView | 3853 | 32 | — | 0090-elements-2.js |
| sameAsNotation | 3886 | 9 | — | 0090-elements-2.js |
| mathMarks | 3898 | 9 | — | 0090-elements-2.js |
| naturalSource | 3913 | 8 | — | 0090-elements-2.js |
| revealAt | 3921 | 10 | — | 0090-elements-2.js |
| revealIn | 3932 | 5 | — | 0090-elements-2.js |
| inputNotes | 3983 | 72 | — | 0090-elements-2.js |
| withNotes | 4057 | 10 | — | 0090-elements-2.js |
| previewFor | 4069 | 24 | — | 0090-elements-2.js |
| previewAnswer | 4094 | 9 | — | 0090-elements-2.js |
| previewRefs | 4106 | 9 | — | 0090-elements-2.js |
| stopPreview | 4117 | 1 | previewAgain | 0090-elements-2.js |
| runPreview | 4118 | 32 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 4157 | 17 | — | 0090-elements-2.js |
| resultOf | 4176 | 1 | — | 0090-elements-2.js |
| shownText | 4177 | 6 | — | 0090-elements-2.js |
| displayResult | 4183 | 7 | — | 0090-elements-2.js |
| typedAgain | 4194 | 5 | — | 0090-elements-2.js |
| copyResultText | 4199 | 5 | — | 0090-elements-2.js |
| latexOf | 4207 | 31 | — | 0090-elements-2.js |
| unitsTeX | 4241 | 20 | — | 0090-elements-2.js |
| ungroupText | 4263 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 4269 | 4 | — | 0090-elements-2.js |
| resultText | 4273 | 4 | — | 0090-elements-2.js |
| splitMatrices | 4284 | 40 | — | 0090-elements-2.js |
| supText | 4337 | 1 | — | 0090-elements-2.js |
| topApprox | 4339 | 13 | — | 0090-elements-2.js |
| answerWords | 4355 | 6 | — | 0090-elements-2.js |
| LIST_SEP | 4363 | 1 | — | 0090-elements-2.js |
| solved | 4364 | 1 | — | 0090-elements-2.js |
| plainDecimal | 4367 | 1 | — | 0090-elements-2.js |
| resultLines | 4377 | 7 | — | 0090-elements-2.js |
| hasUnits | 4385 | 1 | — | 0090-elements-2.js |
| noEndZeros | 4393 | 7 | — | 0090-elements-2.js |
| numberNodes | 4403 | 41 | — | 0090-elements-2.js |
| plainInto | 4445 | 14 | — | 0090-elements-2.js |
| groupText | 4465 | 14 | — | 0090-elements-2.js |
| mathWords | 4483 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 4547 | 8 | — | 0090-elements-2.js |
| mjRedraw | 4578 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 4615 | 13 | — | 0090-elements-2.js |
| showResult | 4629 | 9 | — | 0090-elements-2.js |
| nearFit | 4638 | 12 | — | 0090-elements-2.js |
| showOnly | 4650 | 20 | — | 0090-elements-2.js |
| showReply | 4670 | 1 | — | 0090-elements-2.js |
| fitLines | 4673 | 37 | — | 0090-elements-2.js |
| isMathWord | 4713 | 1 | — | 0090-elements-2.js |
| mathResult | 4716 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4931 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4932 | 6 | — | 0090-elements-2.js |
| argName | 5018 | 8 | — | 0090-elements-2.js |
| argNames | 5026 | 1 | — | 0090-elements-2.js |
| kindText | 5027 | 7 | — | 0090-elements-2.js |
| lineMessage | 5037 | 1 | — | 0090-elements-2.js |
| localMessage | 5038 | 1 | — | 0090-elements-2.js |
| engineMessage | 5039 | 16 | — | 0090-elements-2.js |
| sayable | 5063 | 1 | — | 0090-elements-2.js |
| POLE | 5064 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 5065 | 1 | — | 0090-elements-2.js |
| typedCall | 5067 | 4 | — | 0090-elements-2.js |
| TOO_LARGE | 5071 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 5082 | 1 | — | 0100-giac-1.js |
| casKind | 5086 | 4 | — | 0100-giac-1.js |
| lateReply | 5090 | 1 | — | 0100-giac-1.js |
| casUnsolved | 5092 | 10 | — | 0100-giac-1.js |
| typedDecimal | 5105 | 1 | — | 0100-giac-1.js |
| casApproxOnly | 5106 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 5116 | 7 | — | 0100-giac-1.js |
| casHint | 5124 | 13 | — | 0100-giac-1.js |
| casLoad | 5140 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 5144 | 9 | — | 0100-giac-1.js |
| casFailText | 5155 | 1 | — | 0100-giac-1.js |
| casPlain | 5162 | 1 | — | 0100-giac-1.js |
| casShownPlain | 5163 | 1 | — | 0100-giac-1.js |
| casPlainReply | 5168 | 6 | — | 0100-giac-1.js |
| casChecks | 5177 | 1 | — | 0100-giac-1.js |
| casSame | 5178 | 1 | — | 0100-giac-1.js |
| casClose | 5178 | 1 | — | 0100-giac-1.js |
| casBoolNum | 5179 | 1 | — | 0100-giac-1.js |
| casCheck | 5179 | 1 | — | 0100-giac-1.js |
| casPoleFail | 5186 | 26 | — | 0100-giac-1.js |
| casSidesFail | 5216 | 21 | — | 0100-giac-1.js |
| casAngled | 5242 | 1 | — | 0100-giac-1.js |
| giacPairExact | 5248 | 16 | — | 0100-giac-1.js |
| casSigned | 5267 | 9 | — | 0100-giac-1.js |
| casTry | 5277 | 142 | casUsed | 0100-giac-1.js |
| withGiac | 5425 | 21 | — | 0100-giac-1.js |
| undoneMessage | 5448 | 65 | — | 0100-giac-1.js |
| whyNone | 5514 | 6 | — | 0100-giac-1.js |
| topArgs | 5521 | 10 | — | 0100-giac-1.js |
| orderNote | 5533 | 3 | — | 0100-giac-1.js |
| INFINITE_SUM | 5536 | 1 | — | 0100-giac-1.js |
| engineForm | 5537 | 1 | — | 0100-giac-1.js |
| exactAgain | 5548 | 11 | — | 0100-giac-1.js |
| fixIntegral | 5559 | 32 | — | 0100-giac-1.js |
| QUANTITY | 5597 | 15 | — | 0100-giac-1.js |
| quantityName | 5612 | 1 | — | 0100-giac-1.js |
| dimText | 5614 | 12 | — | 0100-giac-1.js |
| mismatchNote | 5626 | 4 | — | 0100-giac-1.js |
| unitsNamed | 5636 | 11 | — | 0100-giac-1.js |
| targetOf | 5648 | 19 | — | 0100-giac-1.js |
| dimSum | 5668 | 1 | — | 0100-giac-1.js |
| powersOf | 5669 | 1 | — | 0100-giac-1.js |
| sourceOf | 5671 | 17 | — | 0100-giac-1.js |
| KIND_NAME | 5690 | 1 | — | 0100-giac-1.js |
| oneOfKinds | 5691 | 1 | — | 0100-giac-1.js |
| otherKind | 5692 | 1 | — | 0100-giac-1.js |
| nearKind | 5695 | 2 | — | 0100-giac-1.js |
| showUnitLine | 5753 | 25 | — | 0100-giac-1.js |
| showPreview | 5786 | 6 | liveRes | 0100-giac-1.js |
| squashExpr | 5796 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 5797 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 5798 | 39 | — | 0100-giac-1.js |
| inchHint | 5840 | 10 | — | 0100-giac-1.js |
| zeroPowIn | 5854 | 1 | — | 0100-giac-1.js |
| symbolNote | 5857 | 21 | — | 0100-giac-1.js |
| inNote | 5879 | 4 | — | 0100-giac-1.js |
| inchNote | 5883 | 10 | — | 0100-giac-1.js |
| cutMessage | 5894 | 6 | — | 0100-giac-1.js |
| STARTING | 5901 | 1 | — | 0100-giac-1.js |
| fieldEnd | 5916 | 1 | — | 0100-giac-1.js |
| fieldStep | 5917 | 1 | — | 0100-giac-1.js |
| later | 5918 | 1 | — | 0100-giac-1.js |
| waits | 5919 | 1 | — | 0100-giac-1.js |
| commit | 5940 | 17 | committing, stopping | 0100-giac-1.js |
| sayNote | 5959 | 5 | — | 0100-giac-1.js |
| unanswered | 5966 | 7 | — | 0100-giac-1.js |
| exactCame | 5976 | 3 | — | 0100-giac-1.js |
| commitWork | 5979 | 270 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 6264 | 1 | — | 0100-giac-1.js |
| keptStale | 6265 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 6269 | 1 | — | 0100-giac-1.js |
| flashRecorded | 6273 | 8 | flashTimer | 0100-giac-1.js |
| keptShow | 6284 | 11 | — | 0100-giac-1.js |
| keepLine | 6295 | 37 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 6336 | 20 | — | 0100-giac-1.js |
| releaseKept | 6358 | 32 | kept | 0100-giac-1.js |
| keptRoom | 6391 | 1 | — | 0100-giac-1.js |
| keptCut | 6398 | 50 | — | 0100-giac-1.js |
| keptStillNewest | 6449 | 5 | — | 0100-giac-1.js |
| refreshDefined | 6474 | 15 | defCount | 0100-giac-1.js |
| saveArgs | 6507 | 16 | — | 0100-giac-1.js |
| definitionKept | 6525 | 23 | — | 0100-giac-1.js |
| definitionMade | 6548 | 11 | — | 0100-giac-1.js |
| setInput | 6559 | 13 | — | 0100-giac-1.js |
| hasAns | 6578 | 1 | — | 0110-giac-2.js |
| ansResolved | 6579 | 14 | — | 0110-giac-2.js |
| nativeFailed | 6600 | 7 | — | 0110-giac-2.js |
| announce | 6632 | 7 | — | 0110-giac-2.js |
| formBoxes | 6665 | 1 | — | 0110-giac-2.js |
| cfRow | 6667 | 1 | — | 0110-giac-2.js |
| cfCol | 6668 | 1 | — | 0110-giac-2.js |
| cfOp | 6669 | 1 | — | 0110-giac-2.js |
| cfBig | 6670 | 1 | — | 0110-giac-2.js |
| cfT | 6671 | 1 | — | 0110-giac-2.js |
| cfLbl | 6672 | 1 | — | 0110-giac-2.js |
| textWidth | 6772 | 1 | — | 0110-giac-2.js |
| cfTeX | 6774 | 1 | — | 0110-giac-2.js |
| renderTeX | 6775 | 4 | — | 0110-giac-2.js |
| scanBox | 6783 | 11 | — | 0110-giac-2.js |
| boxText | 6795 | 5 | — | 0110-giac-2.js |
| asUnknown | 6803 | 5 | — | 0110-giac-2.js |
| formUnknown | 6811 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 6813 | 9 | — | 0110-giac-2.js |
| formVar | 6823 | 5 | — | 0110-giac-2.js |
| formValue | 6828 | 10 | — | 0110-giac-2.js |
| eqNames | 6839 | 4 | — | 0110-giac-2.js |
| countEq | 6843 | 1 | — | 0110-giac-2.js |
| formProblems | 6845 | 36 | — | 0110-giac-2.js |
| formMissing | 6882 | 9 | — | 0110-giac-2.js |
| openForm | 6892 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 7015 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 7077 | 24 | — | 0110-giac-2.js |
| matrixLayout | 7101 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 7151 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 7155 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 7190 | 7 | — | 0110-giac-2.js |
| showCellPos | 7197 | 5 | — | 0110-giac-2.js |
| matrixExpr | 7202 | 27 | — | 0110-giac-2.js |
| equationsLayout | 7231 | 10 | — | 0110-giac-2.js |
| saveEqCells | 7241 | 1 | — | 0110-giac-2.js |
| buildEquations | 7242 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 7276 | 2 | — | 0110-giac-2.js |
| removeEquation | 7278 | 10 | — | 0110-giac-2.js |
| eqVarNames | 7289 | 6 | — | 0110-giac-2.js |
| eqSide | 7296 | 5 | — | 0110-giac-2.js |
| solveExpr | 7301 | 13 | — | 0110-giac-2.js |
| matrixProblem | 7315 | 4 | — | 0110-giac-2.js |
| closeForm | 7319 | 11 | editTarget | 0110-giac-2.js |
| formNext | 7331 | 4 | — | 0110-giac-2.js |
| focusBox | 7338 | 8 | editTarget | 0110-giac-2.js |
| formMove | 7347 | 11 | — | 0110-giac-2.js |
| formEnter | 7361 | 17 | — | 0110-giac-2.js |
| formChanged | 7378 | 68 | — | 0110-giac-2.js |
| revealResult | 7450 | 14 | — | 0110-giac-2.js |
| formInsert | 7465 | 16 | — | 0110-giac-2.js |
| formCalculate | 7481 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 7514 | 8 | — | 0110-giac-2.js |
| formRestore | 7522 | 8 | — | 0110-giac-2.js |
| formRemember | 7531 | 19 | — | 0110-giac-2.js |
| keepDraft | 7553 | 5 | — | 0110-giac-2.js |
| updateFormBar | 7558 | 5 | — | 0110-giac-2.js |
| formStep | 7564 | 14 | — | 0110-giac-2.js |
| formClear | 7578 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 7589 | 23 | — | 0110-giac-2.js |
| matrixCells | 7613 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 7623 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 7636 | 8 | — | 0110-giac-2.js |
| tableIn | 7653 | 19 | — | 0110-giac-2.js |
| splitRow | 7672 | 1 | — | 0110-giac-2.js |
| pasteValue | 7688 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 7696 | 10 | — | 0110-giac-2.js |
| pastedValues | 7707 | 7 | — | 0110-giac-2.js |
| pastedCells | 7715 | 8 | — | 0110-giac-2.js |
| pasteText | 7725 | 6 | — | 0110-giac-2.js |
| clipApi | 7734 | 1 | — | 0110-giac-2.js |
| clipShow | 7737 | 4 | — | 0110-giac-2.js |
| clipLook | 7741 | 8 | — | 0110-giac-2.js |
| clipPaste | 7749 | 11 | — | 0110-giac-2.js |
| pasteChoice | 7762 | 62 | — | 0110-giac-2.js |
| pastedExpr | 7831 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 7840 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 7869 | 27 | — | 0110-giac-2.js |
| parseBlock | 7897 | 14 | — | 0110-giac-2.js |
| matrixPaste | 7911 | 21 | — | 0110-giac-2.js |
| formPaste | 7932 | 28 | — | 0110-giac-2.js |
| splitTop | 7962 | 11 | — | 0110-giac-2.js |
| formFromExpr | 7973 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 8016 | 9 | — | 0110-giac-2.js |
| hasX | 8031 | 1 | — | 0110-giac-2.js |
| r6 | 8032 | 1 | — | 0110-giac-2.js |
| eqVars | 8033 | 4 | — | 0110-giac-2.js |
| formGraphable | 8037 | 19 | — | 0110-giac-2.js |
| resultNumbers | 8057 | 12 | — | 0110-giac-2.js |
| around | 8069 | 1 | — | 0110-giac-2.js |
| pairText | 8071 | 1 | — | 0110-giac-2.js |
| formGraph | 8072 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 8156 | 11 | — | 0120-giac-3.js |
| plotSystem | 8168 | 15 | — | 0120-giac-3.js |
| matrixRows | 8194 | 15 | — | 0120-giac-3.js |
| graphRoute | 8209 | 39 | — | 0120-giac-3.js |
| graphOf | 8248 | 23 | — | 0120-giac-3.js |
| graphLabel | 8272 | 2 | — | 0120-giac-3.js |
| plottable | 8279 | 3 | — | 0120-giac-3.js |
| lastNumberAt | 8291 | 4 | — | 0120-giac-3.js |
| lastNumRoom | 8308 | 5 | — | 0120-giac-3.js |
| updateNextBox | 8315 | 1 | — | 0120-giac-3.js |
| beforeClose | 8317 | 4 | — | 0120-giac-3.js |
| selectBox | 8323 | 17 | — | 0120-giac-3.js |
| firstPart | 8342 | 1 | — | 0120-giac-3.js |
| referenceParts | 8356 | 1 | — | 0120-giac-3.js |
| referenceText | 8357 | 1 | — | 0120-giac-3.js |
| replaceRefs | 8358 | 1 | — | 0120-giac-3.js |
| lineRefs | 8360 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 8361 | 20 | — | 0120-giac-3.js |
| bareOfRefs | 8388 | 1 | — | 0120-giac-3.js |
| resolveRefs | 8410 | 1 | — | 0120-giac-3.js |
| asValue | 8413 | 1 | — | 0120-giac-3.js |
| refsPut | 8415 | 23 | — | 0120-giac-3.js |
| putAns | 8444 | 8 | — | 0120-giac-3.js |
| ansPutIn | 8455 | 1 | — | 0120-giac-3.js |
| isOwnName | 8466 | 1 | — | 0120-giac-3.js |
| ansApart | 8467 | 1 | — | 0120-giac-3.js |
| ansFixed | 8468 | 12 | — | 0120-giac-3.js |
| ansNot | 8480 | 4 | — | 0120-giac-3.js |
| expandHistRefs | 8494 | 1 | — | 0120-giac-3.js |
| hasConstant | 8527 | 4 | — | 0120-giac-3.js |
| rowValue | 8532 | 9 | — | 0120-giac-3.js |
| wrapValue | 8546 | 1 | — | 0120-giac-3.js |
| shownRoundNote | 8549 | 7 | — | 0120-giac-3.js |
| roundHowText | 8557 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 8563 | 1 | — | 0120-giac-3.js |
| approxDecimal | 8569 | 1 | — | 0120-giac-3.js |
| sureZeros | 8574 | 6 | — | 0120-giac-3.js |
| endsOf | 8581 | 4 | — | 0120-giac-3.js |
| endsOfEach | 8585 | 1 | — | 0120-giac-3.js |
| farFrom | 8587 | 8 | — | 0120-giac-3.js |
| halfUlp | 8596 | 1 | — | 0120-giac-3.js |
| keptValue | 8604 | 11 | — | 0120-giac-3.js |
| applyUnc | 8617 | 1 | — | 0120-giac-3.js |
| settlePM | 8622 | 1 | — | 0120-giac-3.js |
| settleUnc | 8627 | 24 | — | 0120-giac-3.js |
| pmRight | 8668 | 1 | — | 0120-giac-3.js |
| lossKind | 8669 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 8684 | 1 | — | 0120-giac-3.js |
| lossFound | 8688 | 18 | — | 0120-giac-3.js |
| settleLoss | 8708 | 35 | — | 0120-giac-3.js |
| lossPreview | 8745 | 6 | — | 0120-giac-3.js |
| decParts | 8753 | 1 | — | 0120-giac-3.js |
| sigDigits | 8755 | 1 | — | 0120-giac-3.js |
| roundSig | 8757 | 1 | — | 0120-giac-3.js |
| decAgree | 8759 | 1 | — | 0120-giac-3.js |
| curPrecision | 8761 | 1 | — | 0120-giac-3.js |
| ansPrecision | 8765 | 1 | — | 0120-giac-3.js |
| ansBack | 8781 | 9 | ansLater | 0120-giac-3.js |
| isSure | 8798 | 1 | — | 0120-giac-3.js |
| bigGet | 8804 | 1 | — | 0120-giac-3.js |
| forgetWorked | 8807 | 1 | — | 0120-giac-3.js |
| bigTried | 8808 | 1 | — | 0120-giac-3.js |
| hpGet | 8809 | 1 | — | 0120-giac-3.js |
| selUnc | 8813 | 5 | — | 0120-giac-3.js |
| lineUsable | 8819 | 1 | — | 0120-giac-3.js |
| refApprox | 8821 | 7 | — | 0120-giac-3.js |
| refineRefs | 8832 | 36 | — | 0120-giac-3.js |
| askExact | 8878 | 8 | — | 0120-giac-3.js |
| askValue | 8886 | 14 | — | 0120-giac-3.js |
| sameAsShown | 8902 | 23 | — | 0120-giac-3.js |
| knowSure | 8927 | 26 | — | 0120-giac-3.js |
| sureRefs | 8954 | 6 | — | 0120-giac-3.js |
| lineAgain | 8965 | 1 | — | 0120-giac-3.js |
| ungrouped | 8966 | 1 | — | 0120-giac-3.js |
| bigExact | 8967 | 28 | — | 0120-giac-3.js |
| endsWithValue | 9008 | 11 | — | 0120-giac-3.js |
| startsWithValue | 9020 | 6 | — | 0120-giac-3.js |
| isFunctionName | 9026 | 4 | — | 0120-giac-3.js |
| insertResult | 9031 | 36 | tapRef | 0120-giac-3.js |
| addTapMark | 9069 | 9 | — | 0120-giac-3.js |
| dropTapMark | 9078 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 9080 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 9086 | 1 | — | 0120-giac-3.js |
| paintTapMark | 9087 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 9095 | 1 | — | 0120-giac-3.js |
| renderHistory | 9103 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 9142 | 6 | — | 0120-giac-3.js |
| drawOlder | 9148 | 16 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 9165 | 1 | — | 0120-giac-3.js |
| prettyExpr | 9169 | 12 | — | 0120-giac-3.js |
| seenExpr | 9182 | 1 | — | 0120-giac-3.js |
| historyItem | 9184 | 63 | — | 0120-giac-3.js |
| fitResultBox | 9249 | 21 | — | 0120-giac-3.js |
| fitMatrices | 9275 | 16 | — | 0120-giac-3.js |
| oneItems | 9298 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 9299 | 1 | — | 0120-giac-3.js |
| oneLineMay | 9300 | 11 | — | 0120-giac-3.js |
| oneLines | 9311 | 19 | — | 0120-giac-3.js |
| edgeFade | 9332 | 6 | — | 0120-giac-3.js |
| fadeSel | 9342 | 1 | — | 0120-giac-3.js |
| fadesIn | 9343 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 9356 | 9 | — | 0120-giac-3.js |
| bindLongPress | 9369 | 27 | — | 0120-giac-3.js |
| placeNumbers | 9403 | 16 | numQ | 0120-giac-3.js |
| lineFsMax | 9425 | 1 | — | 0120-giac-3.js |
| lineFsApply | 9426 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 9434 | 34 | sheetResolve | 0120-giac-3.js |
| menuName | 9469 | 1 | — | 0120-giac-3.js |
| historyMenu | 9470 | 93 | — | 0120-giac-3.js |
| functionOfX | 9565 | 8 | — | 0130-next-steps-and-details-1.js |
| outerParens | 9574 | 5 | — | 0130-next-steps-and-details-1.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 9589 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 9648 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 9658 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 9670 | 15 | — | 0130-next-steps-and-details-1.js |
| runStep | 9685 | 5 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 9690 | 12 | — | 0130-next-steps-and-details-1.js |
| formSays | 9703 | 1 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 9705 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 9718 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 9721 | 14 | — | 0130-next-steps-and-details-1.js |
| vtDec | 9742 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 9748 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 9749 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 9756 | 26 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 9786 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 9787 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 9791 | 18 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 9809 | 109 | — | 0130-next-steps-and-details-1.js |
| detailRows | 9927 | 41 | — | 0130-next-steps-and-details-1.js |
| openWhole | 9975 | 189 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 10164 | 62 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 10227 | 34 | — | 0130-next-steps-and-details-1.js |
| unitRows | 10262 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 10283 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 11397 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 11411 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 11414 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 11420 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 11421 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 11438 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 11442 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 11443 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 11455 | 8 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 11465 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 11527 | 38 | — | 0140-next-steps-and-details-2.js |
| openSteps | 11567 | 132 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 11700 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 11737 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 11744 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 11745 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 11757 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 11758 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 11759 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 11760 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 11766 | 29 | histEdit | 0150-a-line-of-the.js |
| markEditing | 11795 | 1 | — | 0150-a-line-of-the.js |
| toolLinePassed | 11807 | 7 | — | 0150-a-line-of-the.js |
| addToolLine | 11817 | 16 | histPinned | 0150-a-line-of-the.js |
| syncLiveRow | 11833 | 47 | — | 0150-a-line-of-the.js |
| liveCell | 11887 | 40 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 11928 | 7 | — | 0150-a-line-of-the.js |
| caretX | 11937 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 11946 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 11955 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 11965 | 14 | — | 0150-a-line-of-the.js |
| caretKept | 11981 | 7 | — | 0150-a-line-of-the.js |
| caretDown | 11989 | 5 | — | 0150-a-line-of-the.js |
| revealCaret | 11995 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 12011 | 1 | — | 0150-a-line-of-the.js |
| endHistEdit | 12015 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 12027 | 1 | — | 0150-a-line-of-the.js |
| escRe | 12028 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 12030 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 12033 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 12039 | 12 | — | 0150-a-line-of-the.js |
| mayHide | 12055 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 12056 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 12058 | 6 | — | 0150-a-line-of-the.js |
| noAnsYet | 12065 | 4 | — | 0150-a-line-of-the.js |
| ansGone | 12086 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 12097 | 1 | — | 0150-a-line-of-the.js |
| editRefs | 12108 | 19 | — | 0150-a-line-of-the.js |
| ownAns | 12131 | 9 | — | 0150-a-line-of-the.js |
| heldFor | 12141 | 6 | — | 0150-a-line-of-the.js |
| memValue | 12151 | 6 | — | 0150-a-line-of-the.js |
| memPut | 12158 | 1 | — | 0150-a-line-of-the.js |
| snapEntry | 12166 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 12167 | 1 | — | 0150-a-line-of-the.js |
| usedBelow | 12216 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 12220 | 12 | — | 0150-a-line-of-the.js |
| recalcNamed | 12232 | 45 | — | 0150-a-line-of-the.js |
| spreadAsked | 12286 | 7 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 12298 | 14 | — | 0150-a-line-of-the.js |
| defAbove | 12316 | 1 | — | 0150-a-line-of-the.js |
| namesOf | 12317 | 1 | — | 0150-a-line-of-the.js |
| usedInDef | 12318 | 1 | — | 0150-a-line-of-the.js |
| namesPast | 12318 | 1 | — | 0150-a-line-of-the.js |
| nameGone | 12318 | 1 | — | 0150-a-line-of-the.js |
| ownNames | 12322 | 11 | — | 0150-a-line-of-the.js |
| staleNote | 12333 | 1 | — | 0150-a-line-of-the.js |
| goneMessage | 12334 | 1 | — | 0150-a-line-of-the.js |
| giveLine | 12340 | 16 | — | 0150-a-line-of-the.js |
| giveNames | 12357 | 6 | — | 0150-a-line-of-the.js |
| namesBack | 12364 | 7 | — | 0150-a-line-of-the.js |
| editDependents | 12375 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 12383 | 25 | — | 0150-a-line-of-the.js |
| isAnsNow | 12411 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 12413 | 14 | — | 0150-a-line-of-the.js |
| redrawEntries | 12427 | 11 | — | 0150-a-line-of-the.js |
| revealHistLine | 12442 | 32 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 12475 | 11 | — | 0150-a-line-of-the.js |
| madeOf | 12489 | 6 | — | 0150-a-line-of-the.js |
| oneNumber | 12496 | 1 | — | 0150-a-line-of-the.js |
| readingNote | 12497 | 7 | — | 0150-a-line-of-the.js |
| heldHistEdit | 12509 | 5 | — | 0150-a-line-of-the.js |
| applyHistEdit | 12514 | 161 | histEdit | 0150-a-line-of-the.js |
| tapButton | 12676 | 6 | — | 0150-a-line-of-the.js |
| sheet | 12686 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 12704 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 12713 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 12734 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 12740 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 12761 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 12767 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 12777 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 12792 | 25 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 12825 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 12830 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 12869 | 12 | — | 0150-a-line-of-the.js |
| sheetName | 12897 | 4 | — | 0150-a-line-of-the.js |
| layers | 12901 | 17 | — | 0150-a-line-of-the.js |
| panel | 12920 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 12965 | 72 | — | 0150-a-line-of-the.js |
| fitTitle | 13040 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 13071 | 13 | — | 0150-a-line-of-the.js |
| recalcWithDigits | 13088 | 50 | — | 0150-a-line-of-the.js |
| openRates | 13139 | 27 | ratesTime | 0150-a-line-of-the.js |
| promptSheet | 13169 | 21 | sheetResolve | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 13197 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 13202 | 14 | — | 0160-examples.js |
| runStarter | 13216 | 6 | nextOpts | 0160-examples.js |
| inRadians | 13226 | 1 | — | 0160-examples.js |
| useExample | 13368 | 4 | — | 0160-examples.js |
| openExamples | 13372 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 13408 | 8 | — | 0170-catalogs.js |
| readCatalog | 13423 | 33 | — | 0170-catalogs.js |
| addPrefixed | 13489 | 8 | — | 0170-catalogs.js |
| addCurrencies | 13497 | 7 | — | 0170-catalogs.js |
| catName | 13545 | 1 | — | 0170-catalogs.js |
| openCatalog | 13715 | 67 | — | 0170-catalogs.js |
| localName | 13787 | 8 | — | 0170-catalogs.js |
| catalogRow | 13795 | 39 | — | 0170-catalogs.js |
| syntaxArgs | 13835 | 6 | — | 0170-catalogs.js |
| argSep | 13843 | 1 | — | 0170-catalogs.js |
| syntaxText | 13844 | 9 | — | 0170-catalogs.js |
| functionTemplate | 13855 | 4 | — | 0170-catalogs.js |
| useItem | 13859 | 5 | — | 0170-catalogs.js |
| unitText | 13902 | 5 | — | 0170-catalogs.js |
| loadSugData | 13907 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 13914 | 26 | sugData | 0170-catalogs.js |
| sugContext | 13942 | 16 | — | 0170-catalogs.js |
| lookupUnit | 13958 | 15 | — | 0170-catalogs.js |
| unitsIn | 13975 | 14 | — | 0170-catalogs.js |
| unitNote | 13989 | 1 | — | 0170-catalogs.js |
| conversionChips | 14029 | 13 | — | 0170-catalogs.js |
| nameChips | 14044 | 40 | — | 0170-catalogs.js |
| ownChips | 14085 | 7 | — | 0170-catalogs.js |
| unitCategory | 14093 | 4 | — | 0170-catalogs.js |
| showSuggest | 14097 | 11 | — | 0170-catalogs.js |
| applySuggest | 14109 | 21 | — | 0170-catalogs.js |
| ARG_WORDS | 14135 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 14177 | 62 | — | 0170-catalogs.js |
| argContext | 14245 | 18 | — | 0170-catalogs.js |
| updateArgHint | 14263 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 14300 | 18 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 14334 | 1 | — | 0180-plot.js |
| topParts | 14336 | 12 | — | 0180-plot.js |
| topEquals | 14349 | 9 | — | 0180-plot.js |
| polarText | 14359 | 1 | — | 0180-plot.js |
| lineItems | 14361 | 28 | — | 0180-plot.js |
| equal2dKey | 14393 | 1 | — | 0180-plot.js |
| equal2dFor | 14394 | 9 | — | 0180-plot.js |
| plotItems | 14403 | 7 | — | 0180-plot.js |
| itemDefines | 14413 | 1 | — | 0180-plot.js |
| boxKind | 14428 | 1 | — | 0180-plot.js |
| tRange | 14430 | 1 | — | 0180-plot.js |
| sampleCurve | 14432 | 28 | — | 0180-plot.js |
| marchCells | 14462 | 48 | — | 0180-plot.js |
| gridAxis | 14510 | 1 | — | 0180-plot.js |
| computeImplicit | 14512 | 50 | — | 0180-plot.js |
| implicitWindow | 14563 | 8 | — | 0180-plot.js |
| shownExpr | 14574 | 1 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 14586 | 1 | — | 0190-sliders.js |
| fkLetters | 14589 | 4 | — | 0190-sliders.js |
| sliderLetters | 14593 | 10 | — | 0190-sliders.js |
| withSliders | 14604 | 4 | — | 0190-sliders.js |
| sliderOf | 14611 | 9 | — | 0190-sliders.js |
| sliderSet | 14620 | 5 | — | 0190-sliders.js |
| sliderValues | 14625 | 5 | — | 0190-sliders.js |
| sliderShown | 14630 | 1 | — | 0190-sliders.js |
| sliderBox | 14633 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 14761 | 22 | — | 0190-sliders.js |
| sliderGif | 14785 | 39 | — | 0190-sliders.js |
| frameWithBand | 14825 | 12 | — | 0190-sliders.js |
| closedCurve | 14839 | 6 | — | 0190-sliders.js |
| selfCrossings | 14851 | 35 | — | 0190-sliders.js |
| crossesItself | 14886 | 40 | — | 0190-sliders.js |
| polarCover | 14935 | 42 | — | 0190-sliders.js |
| overlapShare | 14977 | 38 | — | 0190-sliders.js |
| polarAreaParts | 15017 | 31 | — | 0190-sliders.js |
| curvesBoxOf | 15048 | 1 | — | 0190-sliders.js |
| curveValue | 15049 | 21 | — | 0190-sliders.js |
| curveToolsChanged | 15070 | 23 | — | 0190-sliders.js |
| computeCurves | 15093 | 12 | — | 0190-sliders.js |
| curvesBox | 15106 | 8 | — | 0190-sliders.js |
| drawCurves | 15114 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 15134 | 10 | — | 0190-sliders.js |
| openPlot | 15144 | 213 | — | 0190-sliders.js |
| openPlotWith | 15365 | 30 | — | 0190-sliders.js |
| askEngine | 15400 | 4 | — | 0190-sliders.js |
| askNumber | 15409 | 4 | — | 0190-sliders.js |
| askText | 15415 | 1 | — | 0190-sliders.js |
| withoutC | 15419 | 8 | — | 0190-sliders.js |
| applyPending | 15428 | 45 | — | 0190-sliders.js |
| compute | 15487 | 100 | — | 0190-sliders.js |
| autoView | 15587 | 50 | — | 0190-sliders.js |
| ctlRoom | 15638 | 4 | — | 0190-sliders.js |
| withoutRoom | 15643 | 5 | — | 0190-sliders.js |
| gifRoom | 15649 | 5 | — | 0190-sliders.js |
| niceStep | 15654 | 6 | — | 0190-sliders.js |
| fmt | 15661 | 7 | — | 0190-sliders.js |
| gridValues | 15670 | 8 | — | 0190-sliders.js |
| viewOk | 15679 | 4 | — | 0190-sliders.js |
| draw | 15683 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 15794 | 27 | — | 0190-sliders.js |
| shortValue | 15823 | 10 | — | 0190-sliders.js |
| zoom | 15833 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 15864 | 134 | — | 0190-sliders.js |
| showPoint | 15998 | 22 | — | 0190-sliders.js |
| setItems | 16021 | 29 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 16053 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 16101 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 16102 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 16107 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 16126 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 16130 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 16131 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 16146 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 16175 | 10 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 16189 | 21 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 16214 | 53 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 16277 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 16282 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 16283 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 16285 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 16289 | 10 | — | 0210-integrals-for-lengths-areas.js |
| arcText | 16301 | 13 | — | 0210-integrals-for-lengths-areas.js |
| symText | 16315 | 5 | — | 0210-integrals-for-lengths-areas.js |
| surfaceText | 16321 | 4 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 16330 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 16356 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 16374 | 22 | — | 0210-integrals-for-lengths-areas.js |
| halved | 16398 | 10 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 16410 | 8 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 16419 | 1 | — | 0210-integrals-for-lengths-areas.js |
| nothing | 16422 | 1 | — | 0210-integrals-for-lengths-areas.js |
| trusted | 16424 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 16432 | 14 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 16452 | 22 | — | 0210-integrals-for-lengths-areas.js |
| simpsonTurn | 16475 | 8 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 16483 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 16485 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 16499 | 26 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 16525 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 16527 | 5 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 16533 | 15 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 16555 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 16557 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 16577 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 16600 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 16606 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 16614 | 19 | — | 0220-only-where-the-functions.js |
| realIntervals | 16636 | 30 | — | 0220-only-where-the-functions.js |
| fineSamples | 16667 | 4 | — | 0220-only-where-the-functions.js |
| endSamples | 16673 | 6 | — | 0220-only-where-the-functions.js |
| breakIn | 16683 | 31 | — | 0220-only-where-the-functions.js |
| breaksOf | 16715 | 19 | — | 0220-only-where-the-functions.js |
| valuesAt | 16735 | 1 | — | 0220-only-where-the-functions.js |
| smoothAt | 16737 | 9 | — | 0220-only-where-the-functions.js |
| cornerIn | 16747 | 16 | — | 0220-only-where-the-functions.js |
| topIn | 16765 | 7 | — | 0220-only-where-the-functions.js |
| partsAt | 16773 | 5 | — | 0220-only-where-the-functions.js |
| zerosTouched | 16782 | 27 | — | 0220-only-where-the-functions.js |
| intersectParts | 16812 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 16824 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 16837 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 16839 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 16844 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 16850 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 16851 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 16853 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 16854 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 16861 | 8 | — | 0220-only-where-the-functions.js |
| curveRange | 16871 | 6 | — | 0220-only-where-the-functions.js |
| curveOwn | 16879 | 51 | — | 0220-only-where-the-functions.js |
| cuspsOf | 16931 | 19 | — | 0220-only-where-the-functions.js |
| arcByValues | 16952 | 4 | — | 0220-only-where-the-functions.js |
| roughly | 16957 | 7 | — | 0220-only-where-the-functions.js |
| integralInPieces | 16965 | 12 | — | 0220-only-where-the-functions.js |
| curveLength | 16980 | 29 | — | 0220-only-where-the-functions.js |
| computeLength | 17012 | 63 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 17081 | 65 | — | 0230-area.js |
| syncAreaBox | 17147 | 8 | — | 0230-area.js |
| setAreaOpen | 17157 | 11 | — | 0230-area.js |
| revToggled | 17170 | 11 | — | 0230-area.js |
| revFailed | 17189 | 6 | — | 0230-area.js |
| revLit | 17195 | 1 | — | 0230-area.js |
| revTo3d | 17196 | 25 | — | 0230-area.js |
| revHint | 17223 | 13 | — | 0230-area.js |
| revReady | 17238 | 7 | — | 0230-area.js |
| buildShapes | 17249 | 27 | — | 0230-area.js |
| buildShapes2d | 17276 | 1 | — | 0230-area.js |
| drawShape2d | 17279 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 17291 | 23 | — | 0230-area.js |
| areaG | 17314 | 1 | — | 0230-area.js |
| areaTyped | 17318 | 1 | — | 0230-area.js |
| areaPairChanged | 17319 | 69 | — | 0230-area.js |
| areaEdgeMoved | 17391 | 16 | — | 0230-area.js |
| findCrossings | 17411 | 52 | — | 0230-area.js |
| crossingsOver | 17466 | 12 | — | 0230-area.js |
| short | 17479 | 1 | — | 0230-area.js |
| splitRoots | 17481 | 8 | — | 0230-area.js |
| computeArea | 17492 | 12 | — | 0230-area.js |
| areaNotDrawn | 17505 | 10 | — | 0230-area.js |
| areaKey | 17516 | 4 | — | 0230-area.js |
| showAreaMode | 17520 | 7 | — | 0230-area.js |
| setAreaMode | 17527 | 11 | — | 0230-area.js |
| revealArea | 17539 | 9 | — | 0230-area.js |
| computeAreaOnly | 17549 | 95 | — | 0230-area.js |
| seriesY | 17646 | 11 | — | 0230-area.js |
| drawArea | 17657 | 88 | — | 0230-area.js |
| fmtK | 17746 | 5 | — | 0230-area.js |
| revState | 17752 | 4 | — | 0230-area.js |
| revUndoable | 17756 | 12 | — | 0230-area.js |
| revRestore | 17768 | 7 | — | 0230-area.js |
| revOpen | 17776 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 17795 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 17796 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 17798 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 17803 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 17815 | 1 | — | 0240-solids-of-revolution.js |
| revInside | 17818 | 11 | — | 0240-solids-of-revolution.js |
| revSolve | 17831 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 17846 | 48 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 17895 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 17902 | 5 | — | 0240-solids-of-revolution.js |
| poleEndless | 17909 | 8 | — | 0240-solids-of-revolution.js |
| revIntegral | 17920 | 21 | — | 0240-solids-of-revolution.js |
| areaByPieces | 17943 | 20 | — | 0240-solids-of-revolution.js |
| areaAgrees | 17964 | 12 | — | 0240-solids-of-revolution.js |
| revConst | 17978 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 17988 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 17992 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 18047 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 18049 | 145 | — | 0240-solids-of-revolution.js |
| revSymmetric | 18195 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 18222 | 88 | — | 0240-solids-of-revolution.js |
| buildRevolution | 18313 | 143 | — | 0240-solids-of-revolution.js |
| revPappus | 18459 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 18491 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 18504 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 18520 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 18521 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 18523 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 18535 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 18548 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 18555 | 4 | — | 0240-solids-of-revolution.js |
| radText | 18559 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 18570 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 18776 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 18793 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 18959 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 18977 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 18980 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 19004 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 19024 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 19031 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 19056 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 19069 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 19135 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 19248 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 19283 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 19296 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 19326 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 19348 | 1 | — | 0260-volume.js |
| shapeTo3d | 19350 | 7 | — | 0260-volume.js |
| buildVolume3d | 19357 | 147 | — | 0260-volume.js |
| volumeAuto | 19506 | 10 | — | 0260-volume.js |
| volumeAndSurface | 19518 | 7 | — | 0260-volume.js |
| drawSphere | 19527 | 26 | — | 0260-volume.js |
| clearVolume | 19554 | 8 | — | 0260-volume.js |
| setVolumeShade | 19564 | 15 | — | 0260-volume.js |
| solidNow | 19587 | 7 | — | 0260-volume.js |
| showSolidValues | 19594 | 17 | — | 0260-volume.js |
| solidRefresh | 19612 | 4 | — | 0260-volume.js |
| closeVolumeBox | 19617 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 19624 | 30 | — | 0260-volume.js |
| volumeSetup | 19655 | 10 | — | 0260-volume.js |
| realRegion | 19675 | 10 | — | 0260-volume.js |
| findRealRegion | 19685 | 58 | — | 0260-volume.js |
| signChanges | 19744 | 9 | — | 0260-volume.js |
| polar | 19753 | 1 | — | 0260-volume.js |
| regionExpr | 19756 | 6 | — | 0260-volume.js |
| regionNumeric | 19764 | 10 | — | 0260-volume.js |
| regionDigits | 19775 | 1 | — | 0260-volume.js |
| regionExact | 19781 | 1 | — | 0260-volume.js |
| regionIntegral | 19784 | 8 | — | 0260-volume.js |
| aboutValue | 19793 | 1 | — | 0260-volume.js |
| computeVolume | 19796 | 32 | — | 0260-volume.js |
| encOffer | 19831 | 9 | — | 0260-volume.js |
| computeSurface | 19842 | 71 | — | 0260-volume.js |
| encD | 19936 | 1 | — | 0260-volume.js |
| encGrid | 19938 | 5 | — | 0260-volume.js |
| encParts | 19944 | 22 | — | 0260-volume.js |
| encEdge | 19968 | 14 | — | 0260-volume.js |
| nearSimples | 19983 | 12 | — | 0260-volume.js |
| nearSimple | 19995 | 1 | — | 0260-volume.js |
| shiftSq | 19997 | 1 | — | 0260-volume.js |
| encValues | 19999 | 1 | — | 0260-volume.js |
| encRound | 20001 | 39 | — | 0260-volume.js |
| encRect | 20042 | 33 | — | 0260-volume.js |
| encSum | 20077 | 28 | — | 0260-volume.js |
| encNumeric | 20107 | 6 | — | 0260-volume.js |
| encText | 20114 | 12 | — | 0260-volume.js |
| encExpr | 20128 | 13 | — | 0260-volume.js |
| encIntegral | 20143 | 20 | — | 0260-volume.js |
| encRegion | 20166 | 34 | — | 0260-volume.js |
| computeEnclosed | 20201 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 20291 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 20292 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 20305 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 20317 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 20338 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 20340 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 20440 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 20513 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 20530 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 20530 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 20532 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 20540 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 20555 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 20563 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 20569 | 33 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 20604 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 20614 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 20626 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 20710 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 20716 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 20725 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 20804 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 20806 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 20815 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 20840 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 20871 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 20937 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 20957 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 20970 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 20981 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 20982 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 20988 | 1 | — | 0280-samples-for-the-graphs.js |
| lifeNum | 21046 | 1 | — | 0280-samples-for-the-graphs.js |
| bigCash | 21047 | 1 | — | 0280-samples-for-the-graphs.js |
| smallCash | 21047 | 1 | — | 0280-samples-for-the-graphs.js |
| saved | 21048 | 1 | — | 0280-samples-for-the-graphs.js |
| monthly | 21049 | 1 | — | 0280-samples-for-the-graphs.js |
| braked | 21050 | 1 | — | 0280-samples-for-the-graphs.js |
| dayHours | 21051 | 1 | — | 0280-samples-for-the-graphs.js |
| graphCards | 21088 | 13 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 21102 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 21103 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 21109 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 21133 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 21142 | 22 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 21177 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 21184 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 21187 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 21194 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 21212 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 21219 | 18 | — | 0290-3d-plot-1.js |
| keptLines | 21247 | 6 | — | 0290-3d-plot-1.js |
| hexRgb | 21253 | 1 | — | 0290-3d-plot-1.js |
| build3d | 21254 | 189 | — | 0290-3d-plot-1.js |
| zRange3d | 21444 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 21457 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 21507 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 21515 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 21531 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 21565 | 16 | — | 0290-3d-plot-1.js |
| realHost | 21583 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 21584 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 21591 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 21597 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 21609 | 5 | — | 0290-3d-plot-1.js |
| openReal | 21614 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 21629 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 21648 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 21669 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 21719 | 10 | — | 0290-3d-plot-1.js |
| labText | 21730 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 21733 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 21734 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 21745 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 21760 | 4 | — | 0290-3d-plot-1.js |
| startFill | 21765 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 21784 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 21799 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 21828 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 21830 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 21832 | 1 | — | 0290-3d-plot-1.js |
| digits | 21834 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 21844 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 21848 | 5 | — | 0290-3d-plot-1.js |
| digRound | 21855 | 29 | — | 0290-3d-plot-1.js |
| digText | 21885 | 8 | — | 0290-3d-plot-1.js |
| digPic | 21894 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 21896 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 21898 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 21902 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 21914 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 21994 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 22003 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 22019 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 22026 | 172 | — | 0290-3d-plot-1.js |
| legend3d | 22201 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 22228 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 22257 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 22278 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 22290 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 22303 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 22316 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 22374 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 22377 | 12 | — | 0290-3d-plot-1.js |
| specRims | 22406 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 22484 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 22515 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 22556 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 22601 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 22608 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 22614 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 22623 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 22628 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 22634 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 22635 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 22636 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 22640 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 22641 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 22642 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 22650 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 22702 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 22726 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 22783 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 22813 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 22846 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 22870 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 22877 | 58 | — | 0300-3d-plot-2.js |
| smoothStep | 22936 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 22943 | 177 | — | 0300-3d-plot-2.js |
| matLook | 23154 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 23173 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 23216 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 23219 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 23220 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 23222 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 23226 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 23232 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 23347 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 23396 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 23416 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 23551 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 23564 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 23621 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 23742 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 23907 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 23950 | 196 | EXPT | 0310-3d-plot-3.js |
| startGrow | 24151 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 24172 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 24174 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 24185 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 24204 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 24235 | 1 | — | 0310-3d-plot-3.js |
| pp | 24237 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 24240 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 24247 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 24257 | 5 | — | 0310-3d-plot-3.js |
| earClip | 24264 | 32 | — | 0310-3d-plot-3.js |
| revolve | 24302 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 24342 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 24350 | 5 | — | 0310-3d-plot-3.js |
| extrude | 24357 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 24387 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 24389 | 5 | — | 0310-3d-plot-3.js |
| headPts | 24396 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 24413 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 24427 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 24502 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 24617 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 24687 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 24716 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 24769 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 24794 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 24853 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 24865 | 251 | — | 0310-3d-plot-3.js |
| modelData | 25117 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 25121 | 786 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 25908 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 25921 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 25942 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 25973 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 26193 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 26194 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 26196 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 26205 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 26206 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 26210 | 6 | — | 0330-shapes-area-length-volume.js |
| headVolume | 26218 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 26219 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 26225 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 26236 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 26237 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 26250 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 26283 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 26297 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 26317 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 26340 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 26364 | 17 | — | 0330-shapes-area-length-volume.js |
| carlsonG | 26384 | 16 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 26401 | 4 | — | 0330-shapes-area-length-volume.js |
| geoNumber | 26406 | 4 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 26412 | 12 | — | 0330-shapes-area-length-volume.js |
| ellipsePerimeterNum | 26426 | 1 | — | 0330-shapes-area-length-volume.js |
| thinEllipse | 26427 | 10 | — | 0330-shapes-area-length-volume.js |
| tankTop | 26452 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 26478 | 11 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 26492 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 26516 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 26529 | 24 | — | 0330-shapes-area-length-volume.js |
| openShapes | 26556 | 534 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 27100 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 27106 | 1 | — | 0340-solid-from-a-profile.js |
| pfRises | 27110 | 1 | — | 0340-solid-from-a-profile.js |
| pfDec | 27111 | 1 | — | 0340-solid-from-a-profile.js |
| pfFrom | 27112 | 5 | — | 0340-solid-from-a-profile.js |
| pfPoints | 27118 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 27137 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 27195 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 27199 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 27205 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 27213 | 13 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 27226 | 202 | — | 0340-solid-from-a-profile.js |
| openStlSheet | 27431 | 50 | sheetResolve | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 27488 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 27491 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 27494 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 27495 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 27496 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 27522 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 27529 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 27541 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 27550 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 27570 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 27593 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 27599 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 27603 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 27622 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 27660 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 27704 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 27738 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 27740 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 27741 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 27747 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 27749 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 27761 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 27774 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 27786 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 27797 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 27816 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 27829 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 27851 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 27858 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 27870 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 27875 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 27920 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 27948 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 27963 | 35 | — | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 28011 | 247 | — | 0370-volume-from-measured-values.js |
| showSphere | 28259 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 28284 | 14 | — | 0380-user-definitions.js |
| noteNames | 28299 | 10 | — | 0380-user-definitions.js |
| saveDefinition | 28318 | 8 | — | 0380-user-definitions.js |
| noArgument | 28327 | 1 | — | 0380-user-definitions.js |
| savedForm | 28329 | 5 | — | 0380-user-definitions.js |
| defineAgain | 28334 | 30 | — | 0380-user-definitions.js |
| renameDef | 28368 | 9 | — | 0380-user-definitions.js |
| keepSaved | 28379 | 5 | — | 0380-user-definitions.js |
| defsNow | 28429 | 4 | — | 0380-user-definitions.js |
| definitionBack | 28435 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 28451 | 1 | — | 0380-user-definitions.js |
| openDefs | 28452 | 154 | — | 0380-user-definitions.js |
| updateVarsBtn | 28607 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 28615 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 28634 | 9 | — | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 28669 | 1 | — | 0400-history-search-selection.js |
| foundLines | 28680 | 1 | — | 0400-history-search-selection.js |
| selectFound | 28681 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 28693 | 6 | — | 0400-history-search-selection.js |
| closeHistSearch | 28700 | 7 | histQuery | 0400-history-search-selection.js |
| filterSoon | 28709 | 4 | — | 0400-history-search-selection.js |
| filterHistory | 28713 | 27 | — | 0400-history-search-selection.js |
| fitSelBar | 28761 | 9 | — | 0400-history-search-selection.js |
| openHistSelect | 28773 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 28794 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 28806 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 28819 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 28832 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 28833 | 31 | — | 0400-history-search-selection.js |
| selKey | 28869 | 1 | — | 0400-history-search-selection.js |
| selJudge | 28870 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 28894 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 28919 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 28927 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 28956 | 6 | — | 0400-history-search-selection.js |
| sameUnit | 28963 | 12 | — | 0400-history-search-selection.js |
| numbersOf | 28977 | 15 | — | 0400-history-search-selection.js |
| putSum | 28993 | 35 | — | 0400-history-search-selection.js |
| selMore | 29028 | 37 | — | 0400-history-search-selection.js |
| numbersTo | 29066 | 5 | — | 0400-history-search-selection.js |
| copySelected | 29071 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 29083 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 29084 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 29100 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 29109 | 24 | — | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 29146 | 12 | — | 0410-memory-keys.js |
| memDecimal | 29160 | 7 | — | 0410-memory-keys.js |
| showMemory | 29167 | 12 | — | 0410-memory-keys.js |
| memOp | 29185 | 19 | memory | 0410-memory-keys.js |
| unitNow | 29205 | 1 | — | 0410-memory-keys.js |
| memRecall | 29214 | 3 | — | 0410-memory-keys.js |
| memAdd | 29219 | 28 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS_251 | 29293 | 5 | — | 0420-what-is-new.js |
| NEWS_25 | 29298 | 13 | — | 0420-what-is-new.js |
| NEWS_24 | 29313 | 17 | — | 0420-what-is-new.js |
| NEWS_231 | 29331 | 15 | — | 0420-what-is-new.js |
| NEWS_23 | 29346 | 17 | — | 0420-what-is-new.js |
| NEWS_221 | 29363 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 29368 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 29385 | 9 | — | 0420-what-is-new.js |
| newsOlder | 29395 | 5 | — | 0420-what-is-new.js |
| CARDS | 29402 | 10 | — | 0420-what-is-new.js |
| tryTextbook | 29413 | 5 | — | 0420-what-is-new.js |
| closeNews | 29420 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 29421 | 29 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 29465 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 29488 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 29489 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 29492 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 29503 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 29505 | 4 | — | 0430-display-digits-per-screen.js |
| deviceRegion | 29533 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 29539 | 7 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 29547 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 29552 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 29562 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 29612 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 29614 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 29630 | 6 | — | 0430-display-digits-per-screen.js |
| ruleDigits | 29640 | 7 | — | 0430-display-digits-per-screen.js |
| digitsMark | 29650 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| leastWhy | 29658 | 1 | — | 0430-display-digits-per-screen.js |
| fmtDigits | 29660 | 13 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 29681 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 29703 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 29721 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 29730 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 29747 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 29750 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 29756 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 29765 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 29775 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 29786 | 22 | — | 0430-display-digits-per-screen.js |
| roundedResult | 29811 | 4 | — | 0430-display-digits-per-screen.js |
| roundedSigns | 29815 | 5 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 29822 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 29843 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 29844 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 29858 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 29864 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 29870 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 29885 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 29989 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 29996 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 30024 | 4 | — | 0440-everyday-calculations.js |
| readBox | 30030 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 30039 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 30046 | 4 | — | 0440-everyday-calculations.js |
| monthsOf | 30053 | 1 | — | 0440-everyday-calculations.js |
| decOf | 30059 | 3 | — | 0440-everyday-calculations.js |
| decShown | 30064 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 30069 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 30070 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 30071 | 7 | — | 0440-everyday-calculations.js |
| numBox | 30080 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 30085 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 30096 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 30103 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 30127 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 30130 | 12 | — | 0440-everyday-calculations.js |
| notNumber | 30144 | 1 | — | 0440-everyday-calculations.js |
| oddBox | 30145 | 4 | — | 0440-everyday-calculations.js |
| toolSaved | 30154 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 30185 | 1 | — | 0440-everyday-calculations.js |
| taxRates | 30195 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 30200 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 30203 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 30206 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 30210 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 30221 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 30240 | 244 | — | 0440-everyday-calculations.js |
| showTable | 30486 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 30503 | 1 | — | 0440-everyday-calculations.js |
| csvText | 30505 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 30513 | 3 | — | 0440-everyday-calculations.js |
| linesOfCsv | 30517 | 7 | — | 0440-everyday-calculations.js |
| csvKeys | 30524 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 30533 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 30540 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 30547 | 14 | — | 0440-everyday-calculations.js |
| ROUNDING | 30570 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 30571 | 1 | — | 0440-everyday-calculations.js |
| kindOfRead | 30577 | 4 | — | 0440-everyday-calculations.js |
| unitButtons | 30581 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 30593 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 30607 | 63 | — | 0440-everyday-calculations.js |
| openPercentTool | 30671 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 30704 | 81 | — | 0440-everyday-calculations.js |
| splitExact | 30793 | 13 | — | 0440-everyday-calculations.js |
| moneyExamples | 30810 | 4 | — | 0440-everyday-calculations.js |
| amountSaid | 30815 | 6 | — | 0440-everyday-calculations.js |
| openSplitTool | 30821 | 33 | — | 0440-everyday-calculations.js |
| fxOf | 30859 | 1 | — | 0440-everyday-calculations.js |
| fxMul | 30861 | 1 | — | 0440-everyday-calculations.js |
| fxPow | 30863 | 1 | — | 0440-everyday-calculations.js |
| fxRoot12 | 30866 | 6 | — | 0440-everyday-calculations.js |
| bigMoney | 30873 | 1 | — | 0440-everyday-calculations.js |
| grown | 30876 | 1 | — | 0440-everyday-calculations.js |
| openLoanTool | 30878 | 77 | — | 0440-everyday-calculations.js |
| yearLabel | 30958 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 30960 | 34 | — | 0440-everyday-calculations.js |
| investLine | 31000 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 31007 | 1 | — | 0445-everyday-calculations-2.js |
| money | 31009 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 31010 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 31012 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 31012 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 31014 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 31016 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 31019 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 31023 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 31023 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 31025 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 31026 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 31027 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 31029 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 31031 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 31044 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 31048 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 31049 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 31053 | 57 | — | 0445-everyday-calculations-2.js |
| buyLine | 31112 | 12 | — | 0445-everyday-calculations-2.js |
| buyLines | 31124 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 31134 | 92 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 31232 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 31306 | 49 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 31357 | 76 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 31434 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 31478 | 10 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 31488 | 58 | — | 0445-everyday-calculations-2.js |
| eraOf | 31550 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 31557 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 31559 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 31579 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 31580 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 31581 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 31583 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 31586 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 31587 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 31633 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 31648 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 31652 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 31658 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 31664 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| CONV_KINDS | 31711 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 31727 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 31729 | 5 | — | 0460-statistics-1.js |
| statNum | 31735 | 12 | — | 0460-statistics-1.js |
| statNumAll | 31750 | 5 | — | 0460-statistics-1.js |
| statVal | 31759 | 4 | — | 0460-statistics-1.js |
| statPlain | 31771 | 3 | — | 0460-statistics-1.js |
| statTextTo | 31782 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 31794 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 31806 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 31819 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 31826 | 4 | — | 0460-statistics-1.js |
| statMedian | 31836 | 1 | — | 0460-statistics-1.js |
| statSum | 31840 | 5 | — | 0460-statistics-1.js |
| statDevs | 31847 | 4 | — | 0460-statistics-1.js |
| statOne | 31852 | 17 | — | 0460-statistics-1.js |
| allSame | 31872 | 1 | — | 0460-statistics-1.js |
| statLine | 31875 | 17 | — | 0460-statistics-1.js |
| statR2 | 31895 | 9 | — | 0460-statistics-1.js |
| statModels | 31905 | 112 | — | 0460-statistics-1.js |
| NOTE_EX | 32030 | 5 | — | 0460-statistics-1.js |
| noteAmount | 32044 | 1 | — | 0460-statistics-1.js |
| notePut | 32045 | 1 | — | 0460-statistics-1.js |
| noteSum | 32046 | 1 | — | 0460-statistics-1.js |
| cellPut | 32049 | 1 | — | 0460-statistics-1.js |
| cellSum | 32050 | 1 | — | 0460-statistics-1.js |
| noteExpand | 32051 | 21 | — | 0460-statistics-1.js |
| slipKey | 32100 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 32102 | 155 | — | 0460-statistics-1.js |
| importDecode | 32274 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 32292 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 32313 | 7 | — | 0460-statistics-1.js |
| importParse | 32321 | 33 | — | 0460-statistics-1.js |
| importFailText | 32354 | 12 | — | 0460-statistics-1.js |
| messageSheet | 32368 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 32383 | 74 | statImport | 0460-statistics-1.js |
| openImportFile | 32459 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 32483 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 32489 | 2 | — | 0460-statistics-1.js |
| noteWord | 32493 | 1 | — | 0460-statistics-1.js |
| noteUses | 32495 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 32509 | 708 | statImport | 0460-statistics-1.js |
| statLgamma | 33222 | 9 | — | 0470-statistics-2.js |
| DISTS | 33232 | 7 | — | 0470-statistics-2.js |
| distCheck | 33241 | 7 | — | 0470-statistics-2.js |
| distPdf | 33249 | 14 | — | 0470-statistics-2.js |
| distMoments | 33284 | 7 | — | 0470-statistics-2.js |
| distRange | 33291 | 8 | — | 0470-statistics-2.js |
| distExpr | 33305 | 14 | — | 0470-statistics-2.js |
| chisqQuantile | 33320 | 12 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 33340 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 33383 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 33411 | 15 | — | 0470-statistics-2.js |
| niceTicks | 33427 | 8 | — | 0470-statistics-2.js |
| tickNum | 33435 | 1 | — | 0470-statistics-2.js |
| binStep | 33439 | 10 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 33450 | 1 | — | 0470-statistics-2.js |
| fitLocked | 33452 | 1 | — | 0470-statistics-2.js |
| statsNow | 33458 | 1 | — | 0470-statistics-2.js |
| statsWith | 33465 | 7 | — | 0470-statistics-2.js |
| statOneDec | 33477 | 20 | — | 0470-statistics-2.js |
| statSqrt | 33500 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 33514 | 752 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| fuelAsk | 34270 | 4 | — | 0470-statistics-2.js |
| fuelQuot | 34276 | 5 | — | 0470-statistics-2.js |
| unitKind | 34294 | 1 | — | 0470-statistics-2.js |
| convUnits | 34297 | 1 | — | 0470-statistics-2.js |
| unitShort | 34299 | 1 | — | 0470-statistics-2.js |
| unitName | 34301 | 1 | — | 0470-statistics-2.js |
| unitMeasures | 34303 | 1 | — | 0470-statistics-2.js |
| unitKindName | 34304 | 1 | — | 0470-statistics-2.js |
| unitGroup | 34306 | 1 | — | 0470-statistics-2.js |
| unitBeside | 34308 | 4 | — | 0470-statistics-2.js |
| plainText | 34318 | 1 | — | 0470-statistics-2.js |
| currencyPlaces | 34320 | 6 | — | 0470-statistics-2.js |
| currencySign | 34327 | 6 | — | 0470-statistics-2.js |
| currencyOtherSigns | 34334 | 5 | — | 0470-statistics-2.js |
| unitFlag | 34340 | 1 | — | 0470-statistics-2.js |
| usualUnits | 34342 | 2 | — | 0470-statistics-2.js |
| lastUnits | 34345 | 1 | — | 0470-statistics-2.js |
| unitParts | 34347 | 13 | — | 0470-statistics-2.js |
| unitWords | 34361 | 1 | — | 0470-statistics-2.js |
| unitFind | 34363 | 21 | — | 0470-statistics-2.js |
| pickUnit | 34385 | 33 | — | 0470-statistics-2.js |
| openConverter | 34420 | 5 | — | 0470-statistics-2.js |
| convertPane | 34432 | 6 | — | 0470-statistics-2.js |
| buildConverter | 34439 | 260 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolMatches | 34903 | 7 | — | 0480-tools-1.js |
| toolTexts | 34915 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 34928 | 1 | — | 0480-tools-1.js |
| loadIT0 | 34937 | 4 | — | 0480-tools-1.js |
| toolMoment | 34946 | 1 | — | 0480-tools-1.js |
| toolCopy | 34947 | 1 | — | 0480-tools-1.js |
| toolKeep | 34948 | 1 | — | 0480-tools-1.js |
| toolMemo | 34950 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 34951 | 1 | — | 0480-tools-1.js |
| itApi | 34952 | 8 | — | 0480-tools-1.js |
| loadCAD | 34961 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 34967 | 4 | — | 0480-tools-1.js |
| cadApi | 34971 | 12 | — | 0480-tools-1.js |
| openCAD | 34983 | 4 | — | 0480-tools-1.js |
| pickCad | 34989 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 35014 | 8 | — | 0480-tools-1.js |
| cadArrived | 35022 | 26 | — | 0480-tools-1.js |
| loadAR | 35049 | 1 | — | 0480-tools-1.js |
| loadAR0 | 35052 | 4 | — | 0480-tools-1.js |
| arApi | 35058 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 35065 | 3 | — | 0480-tools-1.js |
| loadTech | 35071 | 4 | — | 0480-tools-1.js |
| jsonOf | 35075 | 1 | — | 0480-tools-1.js |
| techApi | 35076 | 23 | — | 0480-tools-1.js |
| openTech | 35099 | 3 | — | 0480-tools-1.js |
| openToolLine | 35103 | 1 | — | 0480-tools-1.js |
| itKindOf | 35108 | 17 | — | 0480-tools-1.js |
| itWork | 35125 | 4 | — | 0480-tools-1.js |
| itPreview | 35130 | 8 | — | 0480-tools-1.js |
| itCommit | 35139 | 13 | — | 0480-tools-1.js |
| updateItBand | 35155 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 35171 | 3 | — | 0480-tools-1.js |
| useTool | 35174 | 12 | — | 0480-tools-1.js |
| toolRow | 35186 | 5 | — | 0480-tools-1.js |
| openTools | 35192 | 61 | — | 0480-tools-1.js |
| PH_CATS | 35262 | 2 | — | 0480-tools-1.js |
| PV | 35265 | 23 | — | 0480-tools-1.js |
| PHYS | 35290 | 146 | — | 0480-tools-1.js |
| typedSig | 35438 | 8 | — | 0480-tools-1.js |
| sigRound | 35450 | 17 | — | 0480-tools-1.js |
| unitShow | 35468 | 1 | — | 0480-tools-1.js |
| supNum | 35469 | 1 | — | 0480-tools-1.js |
| unitDim | 35472 | 8 | — | 0480-tools-1.js |
| closedExpr | 35483 | 1 | — | 0480-tools-1.js |
| physValue | 35484 | 16 | — | 0480-tools-1.js |
| physParse | 35501 | 6 | — | 0480-tools-1.js |
| physAsk | 35520 | 1 | — | 0480-tools-1.js |
| physGate | 35522 | 25 | — | 0480-tools-1.js |
| physSolve | 35547 | 52 | — | 0480-tools-1.js |
| openPhysicsTool | 35599 | 189 | — | 0480-tools-1.js |
| PR_UNITS | 35796 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 35797 | 1 | — | 0480-tools-1.js |
| prRng | 35800 | 5 | — | 0480-tools-1.js |
| prGcd | 35805 | 1 | — | 0480-tools-1.js |
| prQ | 35806 | 1 | — | 0480-tools-1.js |
| prQtext | 35807 | 1 | — | 0480-tools-1.js |
| prPoly | 35810 | 9 | — | 0480-tools-1.js |
| prMake | 35820 | 75 | — | 0480-tools-1.js |
| prSteps | 35896 | 1 | — | 0480-tools-1.js |
| prAsk | 35897 | 6 | — | 0480-tools-1.js |
| prAnswer | 35904 | 8 | — | 0480-tools-1.js |
| prParts | 35913 | 7 | — | 0480-tools-1.js |
| prJudge | 35921 | 23 | — | 0480-tools-1.js |
| prHint | 35945 | 11 | — | 0480-tools-1.js |
| prRedo | 35956 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 35957 | 1 | — | 0480-tools-1.js |
| prRedoDel | 35958 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 35962 | 2 | — | 0480-tools-1.js |
| prIsIT | 35964 | 1 | — | 0480-tools-1.js |
| prSub | 35965 | 1 | — | 0480-tools-1.js |
| prGroup4 | 35966 | 1 | — | 0480-tools-1.js |
| prMakeIT | 35967 | 76 | — | 0480-tools-1.js |
| prAskIT | 36043 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 36069 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 36081 | 18 | — | 0480-tools-1.js |
| prHintIT | 36100 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 36128 | 32 | — | 0480-tools-1.js |
| itGoName | 36276 | 6 | — | 0490-tools-2.js |
| itGo | 36282 | 4 | — | 0490-tools-2.js |
| itIndexInto | 36287 | 23 | — | 0490-tools-2.js |
| openITIndex | 36310 | 12 | — | 0490-tools-2.js |
| prPrintPage | 36324 | 13 | — | 0490-tools-2.js |
| prPrint | 36337 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 36347 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 36457 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 36541 | 1 | — | 0490-tools-2.js |
| cardOf | 36550 | 1 | — | 0490-tools-2.js |
| levelName | 36551 | 1 | — | 0490-tools-2.js |
| openLearn | 36552 | 31 | — | 0490-tools-2.js |
| cardGraph | 36584 | 37 | — | 0490-tools-2.js |
| cardExample | 36625 | 18 | — | 0490-tools-2.js |
| cardSection | 36643 | 1 | — | 0490-tools-2.js |
| symLearned | 36660 | 1 | — | 0490-tools-2.js |
| symDictInto | 36661 | 25 | — | 0490-tools-2.js |
| symExample | 36690 | 7 | — | 0490-tools-2.js |
| symSlider | 36698 | 28 | — | 0490-tools-2.js |
| openSymCard | 36727 | 25 | — | 0490-tools-2.js |
| openSymPractice | 36754 | 33 | — | 0490-tools-2.js |
| openCard | 36788 | 35 | — | 0490-tools-2.js |
| autoArgs | 36824 | 1 | — | 0490-tools-2.js |
| openAutoCard | 36825 | 27 | — | 0490-tools-2.js |
| keyWhere | 36856 | 8 | — | 0490-tools-2.js |
| howShown | 36864 | 1 | — | 0490-tools-2.js |
| howGo | 36865 | 1 | — | 0490-tools-2.js |
| howRow | 36866 | 9 | — | 0490-tools-2.js |
| cardForLine | 36876 | 24 | — | 0490-tools-2.js |
| cardKeys | 36901 | 1 | — | 0490-tools-2.js |
| cardHow | 36906 | 7 | — | 0490-tools-2.js |
| lsE | 36914 | 1 | — | 0490-tools-2.js |
| lsS | 36915 | 1 | — | 0490-tools-2.js |
| ownText | 36917 | 1 | — | 0490-tools-2.js |
| lessonFill | 36928 | 10 | — | 0490-tools-2.js |
| prHow | 36940 | 1 | — | 0490-tools-2.js |
| unitSheet | 36943 | 10 | — | 0490-tools-2.js |
| newestLine | 36956 | 1 | — | 0490-tools-2.js |
| openToolId | 36957 | 1 | — | 0490-tools-2.js |
| open3dTry | 36959 | 7 | — | 0490-tools-2.js |
| needLine | 36966 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 36967 | 36 | — | 0490-tools-2.js |
| openAppCard | 37003 | 9 | — | 0490-tools-2.js |
| ownFormulas | 37022 | 4 | — | 0490-tools-2.js |
| openAreaTool | 37027 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 37035 | 7 | — | 0490-tools-2.js |
| TYPED_FORMS | 37045 | 22 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 37079 | 8 | — | 0500-lists.js |
| openLists | 37087 | 6 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 37111 | 2 | — | 0510-result-actions.js |
| copyActs | 37113 | 1 | — | 0510-result-actions.js |
| valueSheet | 37114 | 6 | — | 0510-result-actions.js |
| resultSheet | 37128 | 11 | — | 0510-result-actions.js |
| shownToEngine | 37141 | 7 | — | 0510-result-actions.js |
| keepResult | 37156 | 8 | — | 0510-result-actions.js |
| keepResultLine | 37166 | 51 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| settingsSearch | 37347 | 24 | — | 0520-settings.js |
| openSettings | 37371 | 209 | S, lastSaved | 0520-settings.js |
| settingsChanged | 37580 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| chipNeeded | 37622 | 1 | — | 0520-settings.js |
| updateChips | 37623 | 12 | — | 0520-settings.js |
| fitBar | 37643 | 6 | — | 0520-settings.js |
| fitEntry | 37668 | 33 | — | 0520-settings.js |
| fieldInSight | 37703 | 6 | — | 0520-settings.js |
| setPrecisionNow | 37713 | 10 | — | 0520-settings.js |
| precisionOther | 37724 | 6 | — | 0520-settings.js |
| cycle | 37730 | 7 | — | 0520-settings.js |
| quickNow | 37741 | 1 | — | 0520-settings.js |
| quickSheet | 37742 | 21 | sheetResolve | 0520-settings.js |
| setQuick | 37764 | 6 | — | 0520-settings.js |
| saveSettings | 37775 | 7 | lastSaved | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 37793 | 5 | — | 0530-about.js |
| shareApp | 37799 | 6 | — | 0530-about.js |
| sendFeedback | 37807 | 9 | — | 0530-about.js |
| openAbout | 37816 | 53 | — | 0530-about.js |
| loadLicenses | 37870 | 10 | — | 0530-about.js |
| openLicenses | 37880 | 25 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 37909 | 1 | — | 0540-pro.js |
| proPrompt | 37915 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 37952 | 5 | — | 0540-pro.js |
| openTerms | 37960 | 1 | — | 0540-pro.js |
| cautionLine | 37966 | 4 | — | 0540-pro.js |
| joinSentences | 37971 | 4 | — | 0540-pro.js |
| PRO_FIXED | 37976 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 37988 | 1 | — | 0540-pro.js |
| PRO_LINE | 37990 | 24 | — | 0540-pro.js |
| PRO_INFO | 38015 | 32 | — | 0540-pro.js |
| proFeatures | 38051 | 7 | — | 0540-pro.js |
| proIco | 38081 | 6 | — | 0540-pro.js |
| freeFeatures | 38088 | 6 | — | 0540-pro.js |
| openPro | 38094 | 7 | — | 0540-pro.js |
| proStrip | 38105 | 18 | — | 0540-pro.js |
| fillPro | 38123 | 78 | — | 0540-pro.js |
| buyPro | 38201 | 4 | — | 0540-pro.js |
| restorePro | 38205 | 5 | — | 0540-pro.js |
| proChanged | 38211 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 38227 | 30 | — | 0550-export.js |
| plainNumber | 38262 | 4 | — | 0550-export.js |
| clearHistImport | 38274 | 4 | histImport | 0550-export.js |
| importHistory | 38278 | 6 | histImport | 0550-export.js |
| csvContext | 38299 | 6 | — | 0550-export.js |
| readContext | 38305 | 13 | — | 0550-export.js |
| mapSnapshot | 38318 | 1 | — | 0550-export.js |
| fitFormOk | 38323 | 1 | — | 0550-export.js |
| histArith | 38324 | 1 | — | 0550-export.js |
| histValueOk | 38325 | 1 | — | 0550-export.js |
| saysExact | 38328 | 1 | — | 0550-export.js |
| keptValueOk | 38329 | 1 | — | 0550-export.js |
| histDec | 38337 | 1 | — | 0550-export.js |
| histStale | 38348 | 1 | — | 0550-export.js |
| histOwn | 38350 | 1 | — | 0550-export.js |
| histKindCell | 38351 | 1 | — | 0550-export.js |
| histValueCell | 38359 | 1 | — | 0550-export.js |
| histSolFits | 38362 | 9 | — | 0550-export.js |
| histValueFits | 38374 | 21 | — | 0550-export.js |
| histToolFromFile | 38399 | 15 | — | 0550-export.js |
| exprForm | 38418 | 1 | — | 0550-export.js |
| histKeyExpr | 38419 | 1 | — | 0550-export.js |
| histFromComma | 38421 | 7 | — | 0550-export.js |
| histFromFile | 38432 | 6 | — | 0550-export.js |
| histExprFromFile | 38441 | 4 | — | 0550-export.js |
| histMinute | 38447 | 1 | — | 0550-export.js |
| histFileSame | 38460 | 23 | — | 0550-export.js |
| histAnswerKey | 38486 | 6 | — | 0550-export.js |
| histSameLine | 38495 | 2 | — | 0550-export.js |
| renumberRead | 38501 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 38516 | 6 | — | 0550-export.js |
| parseHistoryFile | 38523 | 102 | — | 0550-export.js |
| histCsvKey | 38650 | 1 | — | 0550-export.js |
| readHistoryFile | 38659 | 85 | histPinned | 0550-export.js |
| historyFileText | 38748 | 1 | — | 0550-export.js |
| exportHistory | 38751 | 18 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 38775 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 38780 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 38788 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 38798 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 38804 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 38813 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 38831 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 38861 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 38884 | 7 | — | 0560-quick-ways-into-the.js |
| saveText | 38896 | 11 | savingWhat | 0560-quick-ways-into-the.js |
| fileSaved | 38907 | 15 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 38948 | 7 | — | 0570-back-pause.js |
| resetKeys | 38959 | 5 | — | 0570-back-pause.js |
| resetSheet | 38964 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 38989 | 12 | — | 0570-back-pause.js |
| undoReady | 39003 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 39007 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 39009 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 39012 | 7 | — | 0570-back-pause.js |
| resetAll | 39019 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 39049 | 5 | — | 0570-back-pause.js |
| putBackDefs | 39058 | 23 | — | 0570-back-pause.js |
| defsOf | 39081 | 1 | — | 0570-back-pause.js |
| namesGone | 39083 | 10 | — | 0570-back-pause.js |
| putBackLater | 39096 | 7 | — | 0570-back-pause.js |
| lostSheet | 39105 | 10 | — | 0570-back-pause.js |
| resetUndo | 39115 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 39176 | 7 | — | 0570-back-pause.js |
| backupPartOf | 39185 | 4 | — | 0570-back-pause.js |
| plainObj | 39189 | 1 | — | 0570-back-pause.js |
| keptInner | 39191 | 1 | — | 0570-back-pause.js |
| nameOk | 39193 | 1 | — | 0570-back-pause.js |
| textOk | 39194 | 1 | — | 0570-back-pause.js |
| defVarOk | 39195 | 1 | — | 0570-back-pause.js |
| defFuncOk | 39196 | 1 | — | 0570-back-pause.js |
| symIdsOk | 39199 | 2 | — | 0570-back-pause.js |
| backupValue | 39202 | 57 | — | 0570-back-pause.js |
| backupCheck | 39262 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 39311 | 4 | — | 0570-back-pause.js |
| utf8Size | 39336 | 10 | — | 0570-back-pause.js |
| megabytes | 39346 | 1 | — | 0570-back-pause.js |
| groupedInt | 39347 | 1 | — | 0570-back-pause.js |
| backupOver | 39349 | 35 | — | 0570-back-pause.js |
| backupData | 39385 | 24 | — | 0570-back-pause.js |
| backupExport | 39409 | 31 | — | 0570-back-pause.js |
| backupSaved | 39441 | 12 | — | 0570-back-pause.js |
| backupImportPick | 39455 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 39473 | 13 | — | 0570-back-pause.js |
| backupArrived | 39487 | 7 | — | 0570-back-pause.js |
| backupSheet | 39495 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 39525 | 1 | — | 0570-back-pause.js |
| defineEach | 39527 | 13 | — | 0570-back-pause.js |
| backupApply | 39540 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 39591 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 39592 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 39625 | 3 | — | 0580-boot.js |
| activeSkin | 39628 | 1 | — | 0580-boot.js |
| skinFace | 39630 | 6 | — | 0580-boot.js |
| openSettingAt | 39637 | 8 | — | 0580-boot.js |
| openThemes | 39646 | 5 | — | 0580-boot.js |
| closeSkinTip | 39656 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 39657 | 21 | skinTip | 0580-boot.js |
| tellBars | 39681 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 39691 | 7 | — | 0580-boot.js |
| addKeyHint | 39699 | 4 | — | 0580-boot.js |
| syncKeyHints | 39703 | 6 | — | 0580-boot.js |
| fitKeyHints | 39711 | 13 | — | 0580-boot.js |
| applyTheme | 39725 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 39756 | 18 | ratesTime | 0580-boot.js |
| localizeStatic | 39781 | 18 | — | 0580-boot.js |
| chooseLanguage | 39802 | 5 | — | 0580-boot.js |
| langAutoLabel | 39808 | 5 | — | 0580-boot.js |
| langAutoNote | 39813 | 1 | — | 0580-boot.js |
| setLanguage | 39814 | 27 | — | 0580-boot.js |
| laterScript | 39870 | 23 | — | 0580-boot.js |
| holdTaps | 39895 | 18 | — | 0580-boot.js |
| readKatex | 39914 | 19 | — | 0580-boot.js |
| wordsMoved | 39937 | 7 | — | 0580-boot.js |
| afterStart | 39944 | 1 | — | 0580-boot.js |
| boot | 39945 | 38 | — | 0580-boot.js |
| startEngine | 39985 | 1 | engineTry | 0580-boot.js |
| tryEngine | 39987 | 47 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
| bootInTwo | 40034 | 7 | — | 0580-boot.js |
