# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 40,092、ページの関数の一番上の関数 1,846、共有の変数（let）119。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 25159 | 786 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 33536 | 752 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 32531 | 708 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 26594 | 534 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 6013 | 270 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| buildConverter | 34461 | 260 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| modelOverlay | 24903 | 251 | 3D plot | 0310-3d-plot-3.js |
| openSections | 28049 | 247 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| simpleTool | 30277 | 239 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openPlot | 15183 | 213 | sliders (1.15.0) | 0190-sliders.js |
| openSettings | 37396 | 209 | settings | 0520-settings.js |
| curveSolidShape | 18609 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 27264 | 202 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 23988 | 196 | 3D plot | 0310-3d-plot-3.js |
| openWhole | 10015 | 189 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 21292 | 189 | 3D plot | 0290-3d-plot-1.js |
| openPhysicsTool | 35621 | 189 | tools | 0480-tools-1.js |
| surfacePaint | 22981 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 22064 | 172 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 18832 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| applyHistEdit | 12554 | 161 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| liquidMesh | 23780 | 161 | 3D plot | 0300-3d-plot-2.js |
| notePasteRead | 32124 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 28490 | 154 | user definitions | 0380-user-definitions.js |
| buildVolume3d | 19396 | 146 | volume (3D graph) | 0260-volume.js |
| PHYS | 35312 | 146 | tools | 0480-tools-1.js |
| revShells | 18088 | 145 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| buildRevolution | 18352 | 143 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| casTry | 5311 | 142 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| setupPlotGestures | 15903 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 12724 | 20 | 18 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| editTarget | 2941 | 17 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| histPinned | 1955 | 7 | 9 | addToolLine, commitWork, keepResultLine, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| histNo | 1776 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 11756 | 39 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1962 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2475 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| ratesTime | 28671 | 5 | 3 | autoUpdateRates, openRates, tryEngine |
| olderLeft | 9135 | 4 | 3 | commitWork, drawOlder, renderHistory |
| selLast | 28810 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 32403 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1959 | 64 | 2 | keepLine, releaseKept |
| histSel | 1936 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1964 | 8 | 2 | liveCell, liveCellOff |
| page | 2240 | 8 | 2 | setPage, settingsChanged |
| sugData | 13914 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1938 | 5 | 2 | memAdd, memOp |
| backupTip | 39615 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1936 | 4 | 2 | closeNews, showNews |
| fromBand | 1965 | 4 | 2 | hideFromBand, showFromBand |
| committing | 5935 | 4 | 2 | commit, commitWork |
| stopping | 5935 | 4 | 2 | commit, commitWork |
| ansLater | 584 | 3 | 2 | ansAgain, ansBack |
| skinTip | 39680 | 3 | 2 | closeSkinTip, maybeSkinTip |
| toastTimer | 352 | 2 | 2 | hideToast, toast |
| liveComposing | 1964 | 2 | 2 | liveCell, liveCellOff |
| refitT | 917 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 1003 | 1 | 2 | openSettings, saveSettings |
| previewAgain | 3754 | 1 | 2 | runPreview, stopPreview |
| commitWaiting | 5935 | 1 | 2 | commitWork, tryEngine |
| nextOpts | 13235 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 13914 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 38296 | 1 | 2 | clearHistImport, importHistory |
| savingWhat | 38920 | 1 | 2 | fileSaved, saveText |
| S | 966 | 80 | 1 | openSettings |
| NF | 1035 | 46 | 1 | applyNumFmt |
| commaMode | 1035 | 32 | 1 | applyNumFmt |
| engineReady | 3754 | 13 | 1 | tryEngine |
| ansNos | 1794 | 10 | 1 | setAnsNos |
| PRO | 1334 | 6 | 1 | proChanged |
| dualKeys | 2475 | 6 | 1 | applyDualKeys |
| rpnKeys | 2428 | 5 | 1 | buildKeypad |
| digitsSeen | 29686 | 4 | 1 | digitsMark |
| histQuery | 1936 | 3 | 1 | closeHistSearch |
| histReveal | 1968 | 3 | 1 | revealHistLine |
| histTouching | 1978 | 3 | 1 | histTouchEnd |
| pinch | 2089 | 3 | 1 | bindPinch |
| engineName | 37808 | 3 | 1 | tryEngine |
| ansFromPage | 594 | 2 | 1 | setAnsFromPage |
| progEl | 2589 | 2 | 1 | progBand |
| rpnEl | 2789 | 2 | 1 | rpnPaint |
| previewTimer | 3754 | 2 | 1 | exprChanged |
| busyTimer | 5935 | 2 | 1 | commitWork |
| flashTimer | 6306 | 2 | 1 | flashRecorded |
| iRad | 16318 | 2 | 1 | computeCurveSolid |
| engineError | 37808 | 2 | 1 | tryEngine |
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
| backToDigits | 2265 | 1 | — | 0080-elements-1.js |
| makeKey | 2266 | 49 | — | 0080-elements-1.js |
| bindPress | 2318 | 25 | — | 0080-elements-1.js |
| openVarPop | 2346 | 13 | — | 0080-elements-1.js |
| placeVarPop | 2359 | 6 | — | 0080-elements-1.js |
| closeVarPop | 2365 | 1 | — | 0080-elements-1.js |
| symPage | 2369 | 23 | — | 0080-elements-1.js |
| symFindKey | 2394 | 1 | — | 0080-elements-1.js |
| openSymFind | 2395 | 14 | — | 0080-elements-1.js |
| symFields | 2411 | 13 | — | 0080-elements-1.js |
| buildKeypad | 2429 | 42 | naturalRow, rpnKeys | 0080-elements-1.js |
| applyDualKeys | 2477 | 17 | dualKeys, page2 | 0080-elements-1.js |
| compactKeys | 2500 | 1 | — | 0080-elements-1.js |
| applyCompactKeys | 2501 | 12 | — | 0080-elements-1.js |
| setPage | 2513 | 13 | page, page2 | 0080-elements-1.js |
| renderPage | 2526 | 13 | — | 0080-elements-1.js |
| updateToolbar | 2539 | 9 | — | 0080-elements-1.js |
| progOn | 2559 | 1 | — | 0080-elements-1.js |
| progDigitOk | 2560 | 4 | — | 0080-elements-1.js |
| progType | 2565 | 7 | — | 0080-elements-1.js |
| progInt | 2573 | 5 | — | 0080-elements-1.js |
| progParts | 2578 | 11 | — | 0080-elements-1.js |
| progBand | 2590 | 10 | progEl | 0080-elements-1.js |
| progSave | 2600 | 1 | — | 0080-elements-1.js |
| rpnClean | 2616 | 10 | — | 0080-elements-1.js |
| rpnItem | 2627 | 8 | — | 0080-elements-1.js |
| rpnLine | 2636 | 1 | — | 0080-elements-1.js |
| rpnFill | 2638 | 6 | — | 0080-elements-1.js |
| rpnRenumber | 2645 | 7 | — | 0080-elements-1.js |
| rpnAllowed | 2652 | 1 | — | 0080-elements-1.js |
| rpnSave | 2654 | 1 | — | 0080-elements-1.js |
| rpnSnap | 2655 | 1 | — | 0080-elements-1.js |
| rpnKey | 2659 | 7 | — | 0080-elements-1.js |
| rpnArg | 2669 | 14 | — | 0080-elements-1.js |
| rpnWork | 2686 | 8 | commitUnc | 0080-elements-1.js |
| histEditing | 2696 | 1 | — | 0080-elements-1.js |
| rpnTake | 2697 | 16 | — | 0080-elements-1.js |
| rpnOp | 2713 | 25 | — | 0080-elements-1.js |
| rpnEnter | 2738 | 11 | — | 0080-elements-1.js |
| rpnSwap | 2749 | 11 | — | 0080-elements-1.js |
| rpnDrop | 2760 | 6 | — | 0080-elements-1.js |
| rpnUndo | 2766 | 7 | — | 0080-elements-1.js |
| rpnShown | 2777 | 12 | — | 0080-elements-1.js |
| rpnPaint | 2790 | 29 | rpnEl | 0080-elements-1.js |
| fitRpn | 2819 | 1 | — | 0080-elements-1.js |
| openProgKeys | 2822 | 6 | — | 0080-elements-1.js |
| progRefresh | 2829 | 5 | progLast | 0080-elements-1.js |
| progPaint | 2834 | 37 | — | 0080-elements-1.js |
| stepArrow | 2874 | 1 | — | 0080-elements-1.js |
| offersWords | 2886 | 6 | — | 0080-elements-1.js |
| setExpr | 2933 | 5 | — | 0080-elements-1.js |
| nfOpts | 2942 | 1 | — | 0080-elements-1.js |
| tgt | 2946 | 1 | — | 0080-elements-1.js |
| boxed | 2946 | 1 | — | 0080-elements-1.js |
| targetChanged | 2949 | 1 | — | 0080-elements-1.js |
| boxSelected | 2951 | 1 | — | 0080-elements-1.js |
| stepOver | 2953 | 1 | — | 0080-elements-1.js |
| insert | 2954 | 43 | — | 0080-elements-1.js |
| naturalNow | 3001 | 1 | — | 0080-elements-1.js |
| naturalKey | 3003 | 17 | — | 0080-elements-1.js |
| naturalMove | 3022 | 11 | — | 0080-elements-1.js |
| mlOn | 3041 | 1 | — | 0080-elements-1.js |
| mlSetup | 3051 | 31 | — | 0080-elements-1.js |
| mlTakeFocus | 3082 | 1 | — | 0080-elements-1.js |
| mlDrawn | 3084 | 1 | — | 0080-elements-1.js |
| mlFromField | 3088 | 23 | — | 0080-elements-1.js |
| mlPlain | 3111 | 5 | — | 0080-elements-1.js |
| mlChanged | 3118 | 9 | — | 0080-elements-1.js |
| mlText | 3127 | 1 | — | 0080-elements-1.js |
| mlKeyboard | 3128 | 2 | — | 0080-elements-1.js |
| mlWords | 3131 | 5 | — | 0080-elements-1.js |
| mlInsert | 3137 | 15 | — | 0080-elements-1.js |
| mlAction | 3153 | 8 | — | 0080-elements-1.js |
| action | 3161 | 90 | — | 0080-elements-1.js |
| toggleKeyboard | 3252 | 13 | kbdMinH, kbdW | 0080-elements-1.js |
| fitText | 3366 | 14 | — | 0080-elements-1.js |
| autosize | 3380 | 19 | — | 0080-elements-1.js |
| wrapScroll | 3402 | 7 | — | 0080-elements-1.js |
| wrapWidth | 3409 | 15 | — | 0080-elements-1.js |
| revealX | 3424 | 15 | — | 0080-elements-1.js |
| fitKeyTabs | 3447 | 24 | — | 0085-key-tabs-fit.js |
| lowScreen | 3486 | 1 | — | 0085-key-tabs-fit.js |
| fitLowKeys | 3487 | 19 | — | 0085-key-tabs-fit.js |
| KM_NAMES | 3523 | 1 | — | 0086-key-modes.js |
| kmParen | 3525 | 6 | — | 0086-key-modes.js |
| KM_KEYS | 3531 | 5 | — | 0086-key-modes.js |
| kmBuild | 3536 | 12 | — | 0086-key-modes.js |
| firstModes | 3557 | 5 | — | 0086-key-modes.js |
| kmTitle | 3570 | 1 | — | 0086-key-modes.js |
| kmChoose | 3571 | 5 | — | 0086-key-modes.js |
| kmSet | 3576 | 5 | — | 0086-key-modes.js |
| kmSync | 3582 | 24 | — | 0086-key-modes.js |
| kmLeave | 3607 | 1 | — | 0086-key-modes.js |
| focusExpr | 3608 | 11 | — | 0090-elements-2.js |
| normalizeJa | 3622 | 10 | — | 0090-elements-2.js |
| normalizeExpr | 3642 | 9 | — | 0090-elements-2.js |
| givenRead | 3658 | 61 | — | 0090-elements-2.js |
| stopped | 3720 | 1 | — | 0090-elements-2.js |
| partOnly | 3722 | 14 | — | 0090-elements-2.js |
| leftOver | 3737 | 4 | — | 0090-elements-2.js |
| normalizeField | 3744 | 7 | — | 0090-elements-2.js |
| draftNow | 3756 | 1 | — | 0090-elements-2.js |
| syncTyping | 3797 | 1 | — | 0090-elements-2.js |
| widthsNow | 3802 | 1 | — | 0090-elements-2.js |
| exprChanged | 3805 | 22 | previewTimer | 0090-elements-2.js |
| withoutOpenTo | 3829 | 1 | — | 0090-elements-2.js |
| asRead | 3830 | 1 | — | 0090-elements-2.js |
| treeProblem | 3851 | 30 | — | 0090-elements-2.js |
| isOpen | 3882 | 1 | — | 0090-elements-2.js |
| updateMathView | 3886 | 33 | — | 0090-elements-2.js |
| sameAsNotation | 3920 | 9 | — | 0090-elements-2.js |
| mathMarks | 3932 | 9 | — | 0090-elements-2.js |
| naturalSource | 3947 | 8 | — | 0090-elements-2.js |
| revealAt | 3955 | 10 | — | 0090-elements-2.js |
| revealIn | 3966 | 5 | — | 0090-elements-2.js |
| inputNotes | 4017 | 72 | — | 0090-elements-2.js |
| withNotes | 4091 | 10 | — | 0090-elements-2.js |
| previewFor | 4103 | 24 | — | 0090-elements-2.js |
| previewAnswer | 4128 | 9 | — | 0090-elements-2.js |
| previewRefs | 4140 | 9 | — | 0090-elements-2.js |
| stopPreview | 4151 | 1 | previewAgain | 0090-elements-2.js |
| runPreview | 4152 | 32 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 4191 | 17 | — | 0090-elements-2.js |
| resultOf | 4210 | 1 | — | 0090-elements-2.js |
| shownText | 4211 | 6 | — | 0090-elements-2.js |
| displayResult | 4217 | 7 | — | 0090-elements-2.js |
| typedAgain | 4228 | 5 | — | 0090-elements-2.js |
| copyResultText | 4233 | 5 | — | 0090-elements-2.js |
| latexOf | 4241 | 31 | — | 0090-elements-2.js |
| unitsTeX | 4275 | 20 | — | 0090-elements-2.js |
| ungroupText | 4297 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 4303 | 4 | — | 0090-elements-2.js |
| resultText | 4307 | 4 | — | 0090-elements-2.js |
| splitMatrices | 4318 | 40 | — | 0090-elements-2.js |
| supText | 4371 | 1 | — | 0090-elements-2.js |
| topApprox | 4373 | 13 | — | 0090-elements-2.js |
| answerWords | 4389 | 6 | — | 0090-elements-2.js |
| LIST_SEP | 4397 | 1 | — | 0090-elements-2.js |
| solved | 4398 | 1 | — | 0090-elements-2.js |
| plainDecimal | 4401 | 1 | — | 0090-elements-2.js |
| resultLines | 4411 | 7 | — | 0090-elements-2.js |
| hasUnits | 4419 | 1 | — | 0090-elements-2.js |
| noEndZeros | 4427 | 7 | — | 0090-elements-2.js |
| numberNodes | 4437 | 41 | — | 0090-elements-2.js |
| plainInto | 4479 | 14 | — | 0090-elements-2.js |
| groupText | 4499 | 14 | — | 0090-elements-2.js |
| mathWords | 4517 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 4581 | 8 | — | 0090-elements-2.js |
| mjRedraw | 4612 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 4649 | 13 | — | 0090-elements-2.js |
| showResult | 4663 | 9 | — | 0090-elements-2.js |
| nearFit | 4672 | 12 | — | 0090-elements-2.js |
| showOnly | 4684 | 20 | — | 0090-elements-2.js |
| showReply | 4704 | 1 | — | 0090-elements-2.js |
| fitLines | 4707 | 37 | — | 0090-elements-2.js |
| isMathWord | 4747 | 1 | — | 0090-elements-2.js |
| mathResult | 4750 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4965 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4966 | 6 | — | 0090-elements-2.js |
| argName | 5052 | 8 | — | 0090-elements-2.js |
| argNames | 5060 | 1 | — | 0090-elements-2.js |
| kindText | 5061 | 7 | — | 0090-elements-2.js |
| lineMessage | 5071 | 1 | — | 0090-elements-2.js |
| localMessage | 5072 | 1 | — | 0090-elements-2.js |
| engineMessage | 5073 | 16 | — | 0090-elements-2.js |
| sayable | 5097 | 1 | — | 0090-elements-2.js |
| POLE | 5098 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 5099 | 1 | — | 0090-elements-2.js |
| typedCall | 5101 | 4 | — | 0090-elements-2.js |
| TOO_LARGE | 5105 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 5116 | 1 | — | 0100-giac-1.js |
| casKind | 5120 | 4 | — | 0100-giac-1.js |
| lateReply | 5124 | 1 | — | 0100-giac-1.js |
| casUnsolved | 5126 | 10 | — | 0100-giac-1.js |
| typedDecimal | 5139 | 1 | — | 0100-giac-1.js |
| casApproxOnly | 5140 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 5150 | 7 | — | 0100-giac-1.js |
| casHint | 5158 | 13 | — | 0100-giac-1.js |
| casLoad | 5174 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 5178 | 9 | — | 0100-giac-1.js |
| casFailText | 5189 | 1 | — | 0100-giac-1.js |
| casPlain | 5196 | 1 | — | 0100-giac-1.js |
| casShownPlain | 5197 | 1 | — | 0100-giac-1.js |
| casPlainReply | 5202 | 6 | — | 0100-giac-1.js |
| casChecks | 5211 | 1 | — | 0100-giac-1.js |
| casSame | 5212 | 1 | — | 0100-giac-1.js |
| casClose | 5212 | 1 | — | 0100-giac-1.js |
| casBoolNum | 5213 | 1 | — | 0100-giac-1.js |
| casCheck | 5213 | 1 | — | 0100-giac-1.js |
| casPoleFail | 5220 | 26 | — | 0100-giac-1.js |
| casSidesFail | 5250 | 21 | — | 0100-giac-1.js |
| casAngled | 5276 | 1 | — | 0100-giac-1.js |
| giacPairExact | 5282 | 16 | — | 0100-giac-1.js |
| casSigned | 5301 | 9 | — | 0100-giac-1.js |
| casTry | 5311 | 142 | casUsed | 0100-giac-1.js |
| withGiac | 5459 | 21 | — | 0100-giac-1.js |
| undoneMessage | 5482 | 65 | — | 0100-giac-1.js |
| whyNone | 5548 | 6 | — | 0100-giac-1.js |
| topArgs | 5555 | 10 | — | 0100-giac-1.js |
| orderNote | 5567 | 3 | — | 0100-giac-1.js |
| INFINITE_SUM | 5570 | 1 | — | 0100-giac-1.js |
| engineForm | 5571 | 1 | — | 0100-giac-1.js |
| exactAgain | 5582 | 11 | — | 0100-giac-1.js |
| fixIntegral | 5593 | 32 | — | 0100-giac-1.js |
| QUANTITY | 5631 | 15 | — | 0100-giac-1.js |
| quantityName | 5646 | 1 | — | 0100-giac-1.js |
| dimText | 5648 | 12 | — | 0100-giac-1.js |
| mismatchNote | 5660 | 4 | — | 0100-giac-1.js |
| unitsNamed | 5670 | 11 | — | 0100-giac-1.js |
| targetOf | 5682 | 19 | — | 0100-giac-1.js |
| dimSum | 5702 | 1 | — | 0100-giac-1.js |
| powersOf | 5703 | 1 | — | 0100-giac-1.js |
| sourceOf | 5705 | 17 | — | 0100-giac-1.js |
| KIND_NAME | 5724 | 1 | — | 0100-giac-1.js |
| oneOfKinds | 5725 | 1 | — | 0100-giac-1.js |
| otherKind | 5726 | 1 | — | 0100-giac-1.js |
| nearKind | 5729 | 2 | — | 0100-giac-1.js |
| showUnitLine | 5787 | 25 | — | 0100-giac-1.js |
| showPreview | 5820 | 6 | liveRes | 0100-giac-1.js |
| squashExpr | 5830 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 5831 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 5832 | 39 | — | 0100-giac-1.js |
| inchHint | 5874 | 10 | — | 0100-giac-1.js |
| zeroPowIn | 5888 | 1 | — | 0100-giac-1.js |
| symbolNote | 5891 | 21 | — | 0100-giac-1.js |
| inNote | 5913 | 4 | — | 0100-giac-1.js |
| inchNote | 5917 | 10 | — | 0100-giac-1.js |
| cutMessage | 5928 | 6 | — | 0100-giac-1.js |
| STARTING | 5935 | 1 | — | 0100-giac-1.js |
| fieldEnd | 5950 | 1 | — | 0100-giac-1.js |
| fieldStep | 5951 | 1 | — | 0100-giac-1.js |
| later | 5952 | 1 | — | 0100-giac-1.js |
| waits | 5953 | 1 | — | 0100-giac-1.js |
| commit | 5974 | 17 | committing, stopping | 0100-giac-1.js |
| sayNote | 5993 | 5 | — | 0100-giac-1.js |
| unanswered | 6000 | 7 | — | 0100-giac-1.js |
| exactCame | 6010 | 3 | — | 0100-giac-1.js |
| commitWork | 6013 | 270 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 6298 | 1 | — | 0100-giac-1.js |
| keptStale | 6299 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 6303 | 1 | — | 0100-giac-1.js |
| flashRecorded | 6307 | 8 | flashTimer | 0100-giac-1.js |
| keptShow | 6318 | 11 | — | 0100-giac-1.js |
| keepLine | 6329 | 37 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 6370 | 20 | — | 0100-giac-1.js |
| releaseKept | 6392 | 32 | kept | 0100-giac-1.js |
| keptRoom | 6425 | 1 | — | 0100-giac-1.js |
| keptCut | 6432 | 50 | — | 0100-giac-1.js |
| keptStillNewest | 6483 | 5 | — | 0100-giac-1.js |
| refreshDefined | 6508 | 15 | defCount | 0100-giac-1.js |
| saveArgs | 6541 | 16 | — | 0100-giac-1.js |
| definitionKept | 6559 | 23 | — | 0100-giac-1.js |
| definitionMade | 6582 | 11 | — | 0100-giac-1.js |
| setInput | 6593 | 13 | — | 0100-giac-1.js |
| hasAns | 6612 | 1 | — | 0110-giac-2.js |
| ansResolved | 6613 | 14 | — | 0110-giac-2.js |
| nativeFailed | 6634 | 7 | — | 0110-giac-2.js |
| announce | 6666 | 7 | — | 0110-giac-2.js |
| formBoxes | 6699 | 1 | — | 0110-giac-2.js |
| cfRow | 6701 | 1 | — | 0110-giac-2.js |
| cfCol | 6702 | 1 | — | 0110-giac-2.js |
| cfOp | 6703 | 1 | — | 0110-giac-2.js |
| cfBig | 6704 | 1 | — | 0110-giac-2.js |
| cfT | 6705 | 1 | — | 0110-giac-2.js |
| cfLbl | 6706 | 1 | — | 0110-giac-2.js |
| textWidth | 6806 | 1 | — | 0110-giac-2.js |
| cfTeX | 6808 | 1 | — | 0110-giac-2.js |
| renderTeX | 6809 | 4 | — | 0110-giac-2.js |
| scanBox | 6817 | 11 | — | 0110-giac-2.js |
| boxText | 6829 | 5 | — | 0110-giac-2.js |
| asUnknown | 6837 | 5 | — | 0110-giac-2.js |
| formUnknown | 6845 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 6847 | 9 | — | 0110-giac-2.js |
| formVar | 6857 | 5 | — | 0110-giac-2.js |
| formValue | 6862 | 10 | — | 0110-giac-2.js |
| eqNames | 6873 | 4 | — | 0110-giac-2.js |
| countEq | 6877 | 1 | — | 0110-giac-2.js |
| formProblems | 6879 | 36 | — | 0110-giac-2.js |
| formMissing | 6916 | 9 | — | 0110-giac-2.js |
| openForm | 6926 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 7049 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 7111 | 24 | — | 0110-giac-2.js |
| matrixLayout | 7135 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 7185 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 7189 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 7224 | 7 | — | 0110-giac-2.js |
| showCellPos | 7231 | 5 | — | 0110-giac-2.js |
| matrixExpr | 7236 | 27 | — | 0110-giac-2.js |
| equationsLayout | 7265 | 10 | — | 0110-giac-2.js |
| saveEqCells | 7275 | 1 | — | 0110-giac-2.js |
| buildEquations | 7276 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 7310 | 2 | — | 0110-giac-2.js |
| removeEquation | 7312 | 10 | — | 0110-giac-2.js |
| eqVarNames | 7323 | 6 | — | 0110-giac-2.js |
| eqSide | 7330 | 5 | — | 0110-giac-2.js |
| solveExpr | 7335 | 13 | — | 0110-giac-2.js |
| matrixProblem | 7349 | 4 | — | 0110-giac-2.js |
| closeForm | 7353 | 11 | editTarget | 0110-giac-2.js |
| formNext | 7365 | 4 | — | 0110-giac-2.js |
| focusBox | 7372 | 8 | editTarget | 0110-giac-2.js |
| formMove | 7381 | 11 | — | 0110-giac-2.js |
| formEnter | 7395 | 17 | — | 0110-giac-2.js |
| formChanged | 7412 | 68 | — | 0110-giac-2.js |
| revealResult | 7484 | 14 | — | 0110-giac-2.js |
| formInsert | 7499 | 16 | — | 0110-giac-2.js |
| formCalculate | 7515 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 7548 | 8 | — | 0110-giac-2.js |
| formRestore | 7556 | 8 | — | 0110-giac-2.js |
| formRemember | 7565 | 19 | — | 0110-giac-2.js |
| keepDraft | 7587 | 5 | — | 0110-giac-2.js |
| updateFormBar | 7592 | 5 | — | 0110-giac-2.js |
| formStep | 7598 | 14 | — | 0110-giac-2.js |
| formClear | 7612 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 7623 | 23 | — | 0110-giac-2.js |
| matrixCells | 7647 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 7657 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 7670 | 8 | — | 0110-giac-2.js |
| tableIn | 7687 | 18 | — | 0110-giac-2.js |
| splitRow | 7705 | 1 | — | 0110-giac-2.js |
| pasteValue | 7721 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 7729 | 10 | — | 0110-giac-2.js |
| pastedValues | 7740 | 7 | — | 0110-giac-2.js |
| pastedCells | 7748 | 8 | — | 0110-giac-2.js |
| pasteText | 7758 | 6 | — | 0110-giac-2.js |
| clipApi | 7767 | 1 | — | 0110-giac-2.js |
| clipShow | 7770 | 4 | — | 0110-giac-2.js |
| clipLook | 7774 | 8 | — | 0110-giac-2.js |
| clipPaste | 7782 | 11 | — | 0110-giac-2.js |
| pasteChoice | 7795 | 62 | — | 0110-giac-2.js |
| pastedExpr | 7864 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 7873 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 7902 | 27 | — | 0110-giac-2.js |
| parseBlock | 7930 | 14 | — | 0110-giac-2.js |
| matrixPaste | 7944 | 21 | — | 0110-giac-2.js |
| formPaste | 7965 | 28 | — | 0110-giac-2.js |
| splitTop | 7995 | 11 | — | 0110-giac-2.js |
| formFromExpr | 8006 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 8049 | 9 | — | 0110-giac-2.js |
| hasX | 8064 | 1 | — | 0110-giac-2.js |
| r6 | 8065 | 1 | — | 0110-giac-2.js |
| eqVars | 8066 | 4 | — | 0110-giac-2.js |
| formGraphable | 8070 | 19 | — | 0110-giac-2.js |
| resultNumbers | 8090 | 12 | — | 0110-giac-2.js |
| around | 8102 | 1 | — | 0110-giac-2.js |
| pairText | 8104 | 1 | — | 0110-giac-2.js |
| formGraph | 8105 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 8189 | 11 | — | 0120-giac-3.js |
| plotSystem | 8201 | 15 | — | 0120-giac-3.js |
| matrixRows | 8227 | 15 | — | 0120-giac-3.js |
| graphRoute | 8242 | 39 | — | 0120-giac-3.js |
| graphOf | 8281 | 23 | — | 0120-giac-3.js |
| graphLabel | 8305 | 2 | — | 0120-giac-3.js |
| plottable | 8312 | 3 | — | 0120-giac-3.js |
| lastNumberAt | 8324 | 4 | — | 0120-giac-3.js |
| lastNumRoom | 8341 | 5 | — | 0120-giac-3.js |
| updateNextBox | 8348 | 1 | — | 0120-giac-3.js |
| beforeClose | 8350 | 4 | — | 0120-giac-3.js |
| selectBox | 8356 | 17 | — | 0120-giac-3.js |
| firstPart | 8375 | 1 | — | 0120-giac-3.js |
| referenceParts | 8389 | 1 | — | 0120-giac-3.js |
| referenceText | 8390 | 1 | — | 0120-giac-3.js |
| replaceRefs | 8391 | 1 | — | 0120-giac-3.js |
| lineRefs | 8393 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 8394 | 20 | — | 0120-giac-3.js |
| bareOfRefs | 8421 | 1 | — | 0120-giac-3.js |
| resolveRefs | 8443 | 1 | — | 0120-giac-3.js |
| asValue | 8446 | 1 | — | 0120-giac-3.js |
| refsPut | 8448 | 23 | — | 0120-giac-3.js |
| putAns | 8477 | 8 | — | 0120-giac-3.js |
| ansPutIn | 8488 | 1 | — | 0120-giac-3.js |
| isOwnName | 8499 | 1 | — | 0120-giac-3.js |
| ansApart | 8500 | 1 | — | 0120-giac-3.js |
| ansFixed | 8501 | 12 | — | 0120-giac-3.js |
| ansNot | 8513 | 4 | — | 0120-giac-3.js |
| expandHistRefs | 8527 | 1 | — | 0120-giac-3.js |
| hasConstant | 8560 | 4 | — | 0120-giac-3.js |
| rowValue | 8565 | 9 | — | 0120-giac-3.js |
| wrapValue | 8579 | 1 | — | 0120-giac-3.js |
| shownRoundNote | 8582 | 7 | — | 0120-giac-3.js |
| roundHowText | 8590 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 8596 | 1 | — | 0120-giac-3.js |
| approxDecimal | 8602 | 1 | — | 0120-giac-3.js |
| sureZeros | 8607 | 6 | — | 0120-giac-3.js |
| endsOf | 8614 | 4 | — | 0120-giac-3.js |
| endsOfEach | 8618 | 1 | — | 0120-giac-3.js |
| farFrom | 8620 | 8 | — | 0120-giac-3.js |
| halfUlp | 8629 | 1 | — | 0120-giac-3.js |
| keptValue | 8637 | 11 | — | 0120-giac-3.js |
| applyUnc | 8650 | 1 | — | 0120-giac-3.js |
| settlePM | 8655 | 1 | — | 0120-giac-3.js |
| settleUnc | 8660 | 24 | — | 0120-giac-3.js |
| pmRight | 8701 | 1 | — | 0120-giac-3.js |
| lossKind | 8702 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 8717 | 1 | — | 0120-giac-3.js |
| lossFound | 8721 | 18 | — | 0120-giac-3.js |
| settleLoss | 8741 | 35 | — | 0120-giac-3.js |
| lossPreview | 8778 | 6 | — | 0120-giac-3.js |
| decParts | 8786 | 1 | — | 0120-giac-3.js |
| sigDigits | 8788 | 1 | — | 0120-giac-3.js |
| roundSig | 8790 | 1 | — | 0120-giac-3.js |
| decAgree | 8792 | 1 | — | 0120-giac-3.js |
| curPrecision | 8794 | 1 | — | 0120-giac-3.js |
| ansPrecision | 8798 | 1 | — | 0120-giac-3.js |
| ansBack | 8814 | 9 | ansLater | 0120-giac-3.js |
| isSure | 8831 | 1 | — | 0120-giac-3.js |
| bigGet | 8837 | 1 | — | 0120-giac-3.js |
| forgetWorked | 8840 | 1 | — | 0120-giac-3.js |
| bigTried | 8841 | 1 | — | 0120-giac-3.js |
| hpGet | 8842 | 1 | — | 0120-giac-3.js |
| selUnc | 8846 | 5 | — | 0120-giac-3.js |
| lineUsable | 8852 | 1 | — | 0120-giac-3.js |
| refApprox | 8854 | 7 | — | 0120-giac-3.js |
| refineRefs | 8865 | 36 | — | 0120-giac-3.js |
| askExact | 8911 | 8 | — | 0120-giac-3.js |
| askValue | 8919 | 14 | — | 0120-giac-3.js |
| sameAsShown | 8935 | 23 | — | 0120-giac-3.js |
| knowSure | 8960 | 26 | — | 0120-giac-3.js |
| sureRefs | 8987 | 6 | — | 0120-giac-3.js |
| lineAgain | 8998 | 1 | — | 0120-giac-3.js |
| ungrouped | 8999 | 1 | — | 0120-giac-3.js |
| bigExact | 9000 | 28 | — | 0120-giac-3.js |
| endsWithValue | 9041 | 11 | — | 0120-giac-3.js |
| startsWithValue | 9053 | 6 | — | 0120-giac-3.js |
| isFunctionName | 9059 | 4 | — | 0120-giac-3.js |
| insertResult | 9064 | 36 | tapRef | 0120-giac-3.js |
| addTapMark | 9102 | 9 | — | 0120-giac-3.js |
| dropTapMark | 9111 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 9113 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 9119 | 1 | — | 0120-giac-3.js |
| paintTapMark | 9120 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 9128 | 1 | — | 0120-giac-3.js |
| renderHistory | 9136 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 9175 | 6 | — | 0120-giac-3.js |
| drawOlder | 9181 | 16 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 9198 | 1 | — | 0120-giac-3.js |
| prettyExpr | 9202 | 12 | — | 0120-giac-3.js |
| seenExpr | 9215 | 1 | — | 0120-giac-3.js |
| historyItem | 9217 | 63 | — | 0120-giac-3.js |
| fitResultBox | 9282 | 21 | — | 0120-giac-3.js |
| fitMatrices | 9308 | 16 | — | 0120-giac-3.js |
| oneItems | 9331 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 9332 | 1 | — | 0120-giac-3.js |
| oneLineMay | 9333 | 11 | — | 0120-giac-3.js |
| oneLines | 9344 | 19 | — | 0120-giac-3.js |
| edgeFade | 9365 | 6 | — | 0120-giac-3.js |
| fadeSel | 9375 | 1 | — | 0120-giac-3.js |
| fadesIn | 9376 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 9389 | 9 | — | 0120-giac-3.js |
| bindLongPress | 9402 | 27 | — | 0120-giac-3.js |
| placeNumbers | 9436 | 16 | numQ | 0120-giac-3.js |
| lineFsMax | 9458 | 1 | — | 0120-giac-3.js |
| lineFsApply | 9459 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 9467 | 34 | sheetResolve | 0120-giac-3.js |
| menuName | 9502 | 1 | — | 0120-giac-3.js |
| historyMenu | 9503 | 93 | — | 0120-giac-3.js |
| functionOfX | 9598 | 8 | — | 0130-next-steps-and-details-1.js |
| outerParens | 9607 | 5 | — | 0130-next-steps-and-details-1.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 9622 | 59 | — | 0130-next-steps-and-details-1.js |
| percentStep | 9681 | 5 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 9688 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 9698 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 9710 | 15 | — | 0130-next-steps-and-details-1.js |
| runStep | 9725 | 5 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 9730 | 12 | — | 0130-next-steps-and-details-1.js |
| formSays | 9743 | 1 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 9745 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 9758 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 9761 | 14 | — | 0130-next-steps-and-details-1.js |
| vtDec | 9782 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 9788 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 9789 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 9796 | 26 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 9826 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 9827 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 9831 | 18 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 9849 | 109 | — | 0130-next-steps-and-details-1.js |
| detailRows | 9967 | 41 | — | 0130-next-steps-and-details-1.js |
| openWhole | 10015 | 189 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 10204 | 62 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 10267 | 34 | — | 0130-next-steps-and-details-1.js |
| unitRows | 10302 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 10323 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 11437 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 11451 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 11454 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 11460 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 11461 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 11478 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 11482 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 11483 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 11495 | 8 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 11505 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 11567 | 38 | — | 0140-next-steps-and-details-2.js |
| openSteps | 11607 | 132 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 11740 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 11777 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 11784 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 11785 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 11797 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 11798 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 11799 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 11800 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 11806 | 29 | histEdit | 0150-a-line-of-the.js |
| markEditing | 11835 | 1 | — | 0150-a-line-of-the.js |
| toolLinePassed | 11847 | 7 | — | 0150-a-line-of-the.js |
| addToolLine | 11857 | 16 | histPinned | 0150-a-line-of-the.js |
| syncLiveRow | 11873 | 47 | — | 0150-a-line-of-the.js |
| liveCell | 11927 | 40 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 11968 | 7 | — | 0150-a-line-of-the.js |
| caretX | 11977 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 11986 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 11995 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 12005 | 14 | — | 0150-a-line-of-the.js |
| caretKept | 12021 | 7 | — | 0150-a-line-of-the.js |
| caretDown | 12029 | 5 | — | 0150-a-line-of-the.js |
| revealCaret | 12035 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 12051 | 1 | — | 0150-a-line-of-the.js |
| endHistEdit | 12055 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 12067 | 1 | — | 0150-a-line-of-the.js |
| escRe | 12068 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 12070 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 12073 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 12079 | 12 | — | 0150-a-line-of-the.js |
| mayHide | 12095 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 12096 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 12098 | 6 | — | 0150-a-line-of-the.js |
| noAnsYet | 12105 | 4 | — | 0150-a-line-of-the.js |
| ansGone | 12126 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 12137 | 1 | — | 0150-a-line-of-the.js |
| editRefs | 12148 | 19 | — | 0150-a-line-of-the.js |
| ownAns | 12171 | 9 | — | 0150-a-line-of-the.js |
| heldFor | 12181 | 6 | — | 0150-a-line-of-the.js |
| memValue | 12191 | 6 | — | 0150-a-line-of-the.js |
| memPut | 12198 | 1 | — | 0150-a-line-of-the.js |
| snapEntry | 12206 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 12207 | 1 | — | 0150-a-line-of-the.js |
| usedBelow | 12256 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 12260 | 12 | — | 0150-a-line-of-the.js |
| recalcNamed | 12272 | 45 | — | 0150-a-line-of-the.js |
| spreadAsked | 12326 | 7 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 12338 | 14 | — | 0150-a-line-of-the.js |
| defAbove | 12356 | 1 | — | 0150-a-line-of-the.js |
| namesOf | 12357 | 1 | — | 0150-a-line-of-the.js |
| usedInDef | 12358 | 1 | — | 0150-a-line-of-the.js |
| namesPast | 12358 | 1 | — | 0150-a-line-of-the.js |
| nameGone | 12358 | 1 | — | 0150-a-line-of-the.js |
| ownNames | 12362 | 11 | — | 0150-a-line-of-the.js |
| staleNote | 12373 | 1 | — | 0150-a-line-of-the.js |
| goneMessage | 12374 | 1 | — | 0150-a-line-of-the.js |
| giveLine | 12380 | 16 | — | 0150-a-line-of-the.js |
| giveNames | 12397 | 6 | — | 0150-a-line-of-the.js |
| namesBack | 12404 | 7 | — | 0150-a-line-of-the.js |
| editDependents | 12415 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 12423 | 25 | — | 0150-a-line-of-the.js |
| isAnsNow | 12451 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 12453 | 14 | — | 0150-a-line-of-the.js |
| redrawEntries | 12467 | 11 | — | 0150-a-line-of-the.js |
| revealHistLine | 12482 | 32 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 12515 | 11 | — | 0150-a-line-of-the.js |
| madeOf | 12529 | 6 | — | 0150-a-line-of-the.js |
| oneNumber | 12536 | 1 | — | 0150-a-line-of-the.js |
| readingNote | 12537 | 7 | — | 0150-a-line-of-the.js |
| heldHistEdit | 12549 | 5 | — | 0150-a-line-of-the.js |
| applyHistEdit | 12554 | 161 | histEdit | 0150-a-line-of-the.js |
| tapButton | 12716 | 6 | — | 0150-a-line-of-the.js |
| sheet | 12726 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 12744 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 12753 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 12774 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 12780 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 12801 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 12807 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 12817 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 12832 | 25 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 12865 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 12870 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 12909 | 12 | — | 0150-a-line-of-the.js |
| sheetName | 12937 | 4 | — | 0150-a-line-of-the.js |
| layers | 12941 | 17 | — | 0150-a-line-of-the.js |
| panel | 12960 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 13005 | 72 | — | 0150-a-line-of-the.js |
| fitTitle | 13080 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 13111 | 13 | — | 0150-a-line-of-the.js |
| recalcWithDigits | 13128 | 50 | — | 0150-a-line-of-the.js |
| openRates | 13179 | 27 | ratesTime | 0150-a-line-of-the.js |
| promptSheet | 13209 | 20 | sheetResolve | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 13236 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 13241 | 14 | — | 0160-examples.js |
| runStarter | 13255 | 6 | nextOpts | 0160-examples.js |
| inRadians | 13265 | 1 | — | 0160-examples.js |
| useExample | 13407 | 4 | — | 0160-examples.js |
| openExamples | 13411 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 13447 | 8 | — | 0170-catalogs.js |
| readCatalog | 13462 | 33 | — | 0170-catalogs.js |
| addPrefixed | 13528 | 8 | — | 0170-catalogs.js |
| addCurrencies | 13536 | 7 | — | 0170-catalogs.js |
| catName | 13584 | 1 | — | 0170-catalogs.js |
| openCatalog | 13754 | 67 | — | 0170-catalogs.js |
| localName | 13826 | 8 | — | 0170-catalogs.js |
| catalogRow | 13834 | 39 | — | 0170-catalogs.js |
| syntaxArgs | 13874 | 6 | — | 0170-catalogs.js |
| argSep | 13882 | 1 | — | 0170-catalogs.js |
| syntaxText | 13883 | 9 | — | 0170-catalogs.js |
| functionTemplate | 13894 | 4 | — | 0170-catalogs.js |
| useItem | 13898 | 5 | — | 0170-catalogs.js |
| unitText | 13941 | 5 | — | 0170-catalogs.js |
| loadSugData | 13946 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 13953 | 26 | sugData | 0170-catalogs.js |
| sugContext | 13981 | 16 | — | 0170-catalogs.js |
| lookupUnit | 13997 | 15 | — | 0170-catalogs.js |
| unitsIn | 14014 | 14 | — | 0170-catalogs.js |
| unitNote | 14028 | 1 | — | 0170-catalogs.js |
| conversionChips | 14068 | 13 | — | 0170-catalogs.js |
| nameChips | 14083 | 40 | — | 0170-catalogs.js |
| ownChips | 14124 | 7 | — | 0170-catalogs.js |
| unitCategory | 14132 | 4 | — | 0170-catalogs.js |
| showSuggest | 14136 | 11 | — | 0170-catalogs.js |
| applySuggest | 14148 | 21 | — | 0170-catalogs.js |
| ARG_WORDS | 14174 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 14216 | 62 | — | 0170-catalogs.js |
| argContext | 14284 | 18 | — | 0170-catalogs.js |
| updateArgHint | 14302 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 14339 | 18 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 14373 | 1 | — | 0180-plot.js |
| topParts | 14375 | 12 | — | 0180-plot.js |
| topEquals | 14388 | 9 | — | 0180-plot.js |
| polarText | 14398 | 1 | — | 0180-plot.js |
| lineItems | 14400 | 28 | — | 0180-plot.js |
| equal2dKey | 14432 | 1 | — | 0180-plot.js |
| equal2dFor | 14433 | 9 | — | 0180-plot.js |
| plotItems | 14442 | 7 | — | 0180-plot.js |
| itemDefines | 14452 | 1 | — | 0180-plot.js |
| boxKind | 14467 | 1 | — | 0180-plot.js |
| tRange | 14469 | 1 | — | 0180-plot.js |
| sampleCurve | 14471 | 28 | — | 0180-plot.js |
| marchCells | 14501 | 48 | — | 0180-plot.js |
| gridAxis | 14549 | 1 | — | 0180-plot.js |
| computeImplicit | 14551 | 50 | — | 0180-plot.js |
| implicitWindow | 14602 | 8 | — | 0180-plot.js |
| shownExpr | 14613 | 1 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 14625 | 1 | — | 0190-sliders.js |
| fkLetters | 14628 | 4 | — | 0190-sliders.js |
| sliderLetters | 14632 | 10 | — | 0190-sliders.js |
| withSliders | 14643 | 4 | — | 0190-sliders.js |
| sliderOf | 14650 | 9 | — | 0190-sliders.js |
| sliderSet | 14659 | 5 | — | 0190-sliders.js |
| sliderValues | 14664 | 5 | — | 0190-sliders.js |
| sliderShown | 14669 | 1 | — | 0190-sliders.js |
| sliderBox | 14672 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 14800 | 22 | — | 0190-sliders.js |
| sliderGif | 14824 | 39 | — | 0190-sliders.js |
| frameWithBand | 14864 | 12 | — | 0190-sliders.js |
| closedCurve | 14878 | 6 | — | 0190-sliders.js |
| selfCrossings | 14890 | 35 | — | 0190-sliders.js |
| crossesItself | 14925 | 40 | — | 0190-sliders.js |
| polarCover | 14974 | 42 | — | 0190-sliders.js |
| overlapShare | 15016 | 38 | — | 0190-sliders.js |
| polarAreaParts | 15056 | 31 | — | 0190-sliders.js |
| curvesBoxOf | 15087 | 1 | — | 0190-sliders.js |
| curveValue | 15088 | 21 | — | 0190-sliders.js |
| curveToolsChanged | 15109 | 23 | — | 0190-sliders.js |
| computeCurves | 15132 | 12 | — | 0190-sliders.js |
| curvesBox | 15145 | 8 | — | 0190-sliders.js |
| drawCurves | 15153 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 15173 | 10 | — | 0190-sliders.js |
| openPlot | 15183 | 213 | — | 0190-sliders.js |
| openPlotWith | 15404 | 30 | — | 0190-sliders.js |
| askEngine | 15439 | 4 | — | 0190-sliders.js |
| askNumber | 15448 | 4 | — | 0190-sliders.js |
| askText | 15454 | 1 | — | 0190-sliders.js |
| withoutC | 15458 | 8 | — | 0190-sliders.js |
| applyPending | 15467 | 45 | — | 0190-sliders.js |
| compute | 15526 | 100 | — | 0190-sliders.js |
| autoView | 15626 | 50 | — | 0190-sliders.js |
| ctlRoom | 15677 | 4 | — | 0190-sliders.js |
| withoutRoom | 15682 | 5 | — | 0190-sliders.js |
| gifRoom | 15688 | 5 | — | 0190-sliders.js |
| niceStep | 15693 | 6 | — | 0190-sliders.js |
| fmt | 15700 | 7 | — | 0190-sliders.js |
| gridValues | 15709 | 8 | — | 0190-sliders.js |
| viewOk | 15718 | 4 | — | 0190-sliders.js |
| draw | 15722 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 15833 | 27 | — | 0190-sliders.js |
| shortValue | 15862 | 10 | — | 0190-sliders.js |
| zoom | 15872 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 15903 | 134 | — | 0190-sliders.js |
| showPoint | 16037 | 22 | — | 0190-sliders.js |
| setItems | 16060 | 29 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 16092 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 16140 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 16141 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 16146 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 16165 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 16169 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 16170 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 16185 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 16214 | 10 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 16228 | 21 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 16253 | 53 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 16316 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 16321 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 16322 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 16324 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 16328 | 10 | — | 0210-integrals-for-lengths-areas.js |
| arcText | 16340 | 13 | — | 0210-integrals-for-lengths-areas.js |
| symText | 16354 | 5 | — | 0210-integrals-for-lengths-areas.js |
| surfaceText | 16360 | 4 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 16369 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 16395 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 16413 | 22 | — | 0210-integrals-for-lengths-areas.js |
| halved | 16437 | 10 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 16449 | 8 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 16458 | 1 | — | 0210-integrals-for-lengths-areas.js |
| nothing | 16461 | 1 | — | 0210-integrals-for-lengths-areas.js |
| trusted | 16463 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 16471 | 14 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 16491 | 22 | — | 0210-integrals-for-lengths-areas.js |
| simpsonTurn | 16514 | 8 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 16522 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 16524 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 16538 | 26 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 16564 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 16566 | 5 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 16572 | 15 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 16594 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 16596 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 16616 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 16639 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 16645 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 16653 | 19 | — | 0220-only-where-the-functions.js |
| realIntervals | 16675 | 30 | — | 0220-only-where-the-functions.js |
| fineSamples | 16706 | 4 | — | 0220-only-where-the-functions.js |
| endSamples | 16712 | 6 | — | 0220-only-where-the-functions.js |
| breakIn | 16722 | 31 | — | 0220-only-where-the-functions.js |
| breaksOf | 16754 | 19 | — | 0220-only-where-the-functions.js |
| valuesAt | 16774 | 1 | — | 0220-only-where-the-functions.js |
| smoothAt | 16776 | 9 | — | 0220-only-where-the-functions.js |
| cornerIn | 16786 | 16 | — | 0220-only-where-the-functions.js |
| topIn | 16804 | 7 | — | 0220-only-where-the-functions.js |
| partsAt | 16812 | 5 | — | 0220-only-where-the-functions.js |
| zerosTouched | 16821 | 27 | — | 0220-only-where-the-functions.js |
| intersectParts | 16851 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 16863 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 16876 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 16878 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 16883 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 16889 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 16890 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 16892 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 16893 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 16900 | 8 | — | 0220-only-where-the-functions.js |
| curveRange | 16910 | 6 | — | 0220-only-where-the-functions.js |
| curveOwn | 16918 | 51 | — | 0220-only-where-the-functions.js |
| cuspsOf | 16970 | 19 | — | 0220-only-where-the-functions.js |
| arcByValues | 16991 | 4 | — | 0220-only-where-the-functions.js |
| roughly | 16996 | 7 | — | 0220-only-where-the-functions.js |
| integralInPieces | 17004 | 12 | — | 0220-only-where-the-functions.js |
| curveLength | 17019 | 29 | — | 0220-only-where-the-functions.js |
| computeLength | 17051 | 63 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 17120 | 65 | — | 0230-area.js |
| syncAreaBox | 17186 | 8 | — | 0230-area.js |
| setAreaOpen | 17196 | 11 | — | 0230-area.js |
| revToggled | 17209 | 11 | — | 0230-area.js |
| revFailed | 17228 | 6 | — | 0230-area.js |
| revLit | 17234 | 1 | — | 0230-area.js |
| revTo3d | 17235 | 25 | — | 0230-area.js |
| revHint | 17262 | 13 | — | 0230-area.js |
| revReady | 17277 | 7 | — | 0230-area.js |
| buildShapes | 17288 | 27 | — | 0230-area.js |
| buildShapes2d | 17315 | 1 | — | 0230-area.js |
| drawShape2d | 17318 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 17330 | 23 | — | 0230-area.js |
| areaG | 17353 | 1 | — | 0230-area.js |
| areaTyped | 17357 | 1 | — | 0230-area.js |
| areaPairChanged | 17358 | 69 | — | 0230-area.js |
| areaEdgeMoved | 17430 | 16 | — | 0230-area.js |
| findCrossings | 17450 | 52 | — | 0230-area.js |
| crossingsOver | 17505 | 12 | — | 0230-area.js |
| short | 17518 | 1 | — | 0230-area.js |
| splitRoots | 17520 | 8 | — | 0230-area.js |
| computeArea | 17531 | 12 | — | 0230-area.js |
| areaNotDrawn | 17544 | 10 | — | 0230-area.js |
| areaKey | 17555 | 4 | — | 0230-area.js |
| showAreaMode | 17559 | 7 | — | 0230-area.js |
| setAreaMode | 17566 | 11 | — | 0230-area.js |
| revealArea | 17578 | 9 | — | 0230-area.js |
| computeAreaOnly | 17588 | 95 | — | 0230-area.js |
| seriesY | 17685 | 11 | — | 0230-area.js |
| drawArea | 17696 | 88 | — | 0230-area.js |
| fmtK | 17785 | 5 | — | 0230-area.js |
| revState | 17791 | 4 | — | 0230-area.js |
| revUndoable | 17795 | 12 | — | 0230-area.js |
| revRestore | 17807 | 7 | — | 0230-area.js |
| revOpen | 17815 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 17834 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 17835 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 17837 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 17842 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 17854 | 1 | — | 0240-solids-of-revolution.js |
| revInside | 17857 | 11 | — | 0240-solids-of-revolution.js |
| revSolve | 17870 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 17885 | 48 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 17934 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 17941 | 5 | — | 0240-solids-of-revolution.js |
| poleEndless | 17948 | 8 | — | 0240-solids-of-revolution.js |
| revIntegral | 17959 | 21 | — | 0240-solids-of-revolution.js |
| areaByPieces | 17982 | 20 | — | 0240-solids-of-revolution.js |
| areaAgrees | 18003 | 12 | — | 0240-solids-of-revolution.js |
| revConst | 18017 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 18027 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 18031 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 18086 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 18088 | 145 | — | 0240-solids-of-revolution.js |
| revSymmetric | 18234 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 18261 | 88 | — | 0240-solids-of-revolution.js |
| buildRevolution | 18352 | 143 | — | 0240-solids-of-revolution.js |
| revPappus | 18498 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 18530 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 18543 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 18559 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 18560 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 18562 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 18574 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 18587 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 18594 | 4 | — | 0240-solids-of-revolution.js |
| radText | 18598 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 18609 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 18815 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 18832 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 18998 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 19016 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 19019 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 19043 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 19063 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 19070 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 19095 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 19108 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 19174 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 19287 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 19322 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 19335 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 19365 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 19387 | 1 | — | 0260-volume.js |
| shapeTo3d | 19389 | 7 | — | 0260-volume.js |
| buildVolume3d | 19396 | 146 | — | 0260-volume.js |
| volumeAuto | 19544 | 10 | — | 0260-volume.js |
| volumeAndSurface | 19556 | 7 | — | 0260-volume.js |
| drawSphere | 19565 | 26 | — | 0260-volume.js |
| clearVolume | 19592 | 8 | — | 0260-volume.js |
| setVolumeShade | 19602 | 15 | — | 0260-volume.js |
| solidNow | 19625 | 7 | — | 0260-volume.js |
| showSolidValues | 19632 | 17 | — | 0260-volume.js |
| solidRefresh | 19650 | 4 | — | 0260-volume.js |
| closeVolumeBox | 19655 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 19662 | 30 | — | 0260-volume.js |
| volumeSetup | 19693 | 10 | — | 0260-volume.js |
| realRegion | 19713 | 10 | — | 0260-volume.js |
| findRealRegion | 19723 | 58 | — | 0260-volume.js |
| signChanges | 19782 | 9 | — | 0260-volume.js |
| polar | 19791 | 1 | — | 0260-volume.js |
| regionExpr | 19794 | 6 | — | 0260-volume.js |
| regionNumeric | 19802 | 10 | — | 0260-volume.js |
| regionDigits | 19813 | 1 | — | 0260-volume.js |
| regionExact | 19819 | 1 | — | 0260-volume.js |
| regionIntegral | 19822 | 8 | — | 0260-volume.js |
| aboutValue | 19831 | 1 | — | 0260-volume.js |
| computeVolume | 19834 | 32 | — | 0260-volume.js |
| encOffer | 19869 | 9 | — | 0260-volume.js |
| computeSurface | 19880 | 71 | — | 0260-volume.js |
| encD | 19974 | 1 | — | 0260-volume.js |
| encGrid | 19976 | 5 | — | 0260-volume.js |
| encParts | 19982 | 22 | — | 0260-volume.js |
| encEdge | 20006 | 14 | — | 0260-volume.js |
| nearSimples | 20021 | 12 | — | 0260-volume.js |
| nearSimple | 20033 | 1 | — | 0260-volume.js |
| shiftSq | 20035 | 1 | — | 0260-volume.js |
| encValues | 20037 | 1 | — | 0260-volume.js |
| encRound | 20039 | 39 | — | 0260-volume.js |
| encRect | 20080 | 33 | — | 0260-volume.js |
| encSum | 20115 | 28 | — | 0260-volume.js |
| encNumeric | 20145 | 6 | — | 0260-volume.js |
| encText | 20152 | 12 | — | 0260-volume.js |
| encExpr | 20166 | 13 | — | 0260-volume.js |
| encIntegral | 20181 | 20 | — | 0260-volume.js |
| encRegion | 20204 | 34 | — | 0260-volume.js |
| computeEnclosed | 20239 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 20329 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 20330 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 20343 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 20355 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 20376 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 20378 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 20478 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 20551 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 20568 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 20568 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 20570 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 20578 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 20593 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 20601 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 20607 | 33 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 20642 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 20652 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 20664 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 20748 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 20754 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 20763 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 20842 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 20844 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 20853 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 20878 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 20909 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 20975 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 20995 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 21008 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 21019 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 21020 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 21026 | 1 | — | 0280-samples-for-the-graphs.js |
| lifeNum | 21084 | 1 | — | 0280-samples-for-the-graphs.js |
| bigCash | 21085 | 1 | — | 0280-samples-for-the-graphs.js |
| smallCash | 21085 | 1 | — | 0280-samples-for-the-graphs.js |
| saved | 21086 | 1 | — | 0280-samples-for-the-graphs.js |
| monthly | 21087 | 1 | — | 0280-samples-for-the-graphs.js |
| braked | 21088 | 1 | — | 0280-samples-for-the-graphs.js |
| dayHours | 21089 | 1 | — | 0280-samples-for-the-graphs.js |
| graphCards | 21126 | 13 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 21140 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 21141 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 21147 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 21171 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 21180 | 22 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 21215 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 21222 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 21225 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 21232 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 21250 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 21257 | 18 | — | 0290-3d-plot-1.js |
| keptLines | 21285 | 6 | — | 0290-3d-plot-1.js |
| hexRgb | 21291 | 1 | — | 0290-3d-plot-1.js |
| build3d | 21292 | 189 | — | 0290-3d-plot-1.js |
| zRange3d | 21482 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 21495 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 21545 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 21553 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 21569 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 21603 | 16 | — | 0290-3d-plot-1.js |
| realHost | 21621 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 21622 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 21629 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 21635 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 21647 | 5 | — | 0290-3d-plot-1.js |
| openReal | 21652 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 21667 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 21686 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 21707 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 21757 | 10 | — | 0290-3d-plot-1.js |
| labText | 21768 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 21771 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 21772 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 21783 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 21798 | 4 | — | 0290-3d-plot-1.js |
| startFill | 21803 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 21822 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 21837 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 21866 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 21868 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 21870 | 1 | — | 0290-3d-plot-1.js |
| digits | 21872 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 21882 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 21886 | 5 | — | 0290-3d-plot-1.js |
| digRound | 21893 | 29 | — | 0290-3d-plot-1.js |
| digText | 21923 | 8 | — | 0290-3d-plot-1.js |
| digPic | 21932 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 21934 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 21936 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 21940 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 21952 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 22032 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 22041 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 22057 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 22064 | 172 | — | 0290-3d-plot-1.js |
| legend3d | 22239 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 22266 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 22295 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 22316 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 22328 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 22341 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 22354 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 22412 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 22415 | 12 | — | 0290-3d-plot-1.js |
| specRims | 22444 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 22522 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 22553 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 22594 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 22639 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 22646 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 22652 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 22661 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 22666 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 22672 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 22673 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 22674 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 22678 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 22679 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 22680 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 22688 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 22740 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 22764 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 22821 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 22851 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 22884 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 22908 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 22915 | 58 | — | 0300-3d-plot-2.js |
| smoothStep | 22974 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 22981 | 177 | — | 0300-3d-plot-2.js |
| matLook | 23192 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 23211 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 23254 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 23257 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 23258 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 23260 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 23264 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 23270 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 23385 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 23434 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 23454 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 23589 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 23602 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 23659 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 23780 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 23945 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 23988 | 196 | EXPT | 0310-3d-plot-3.js |
| startGrow | 24189 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 24210 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 24212 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 24223 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 24242 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 24273 | 1 | — | 0310-3d-plot-3.js |
| pp | 24275 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 24278 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 24285 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 24295 | 5 | — | 0310-3d-plot-3.js |
| earClip | 24302 | 32 | — | 0310-3d-plot-3.js |
| revolve | 24340 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 24380 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 24388 | 5 | — | 0310-3d-plot-3.js |
| extrude | 24395 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 24425 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 24427 | 5 | — | 0310-3d-plot-3.js |
| headPts | 24434 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 24451 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 24465 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 24540 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 24655 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 24725 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 24754 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 24807 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 24832 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 24891 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 24903 | 251 | — | 0310-3d-plot-3.js |
| modelData | 25155 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 25159 | 786 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 25946 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 25959 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 25980 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 26011 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 26231 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 26232 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 26234 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 26243 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 26244 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 26248 | 6 | — | 0330-shapes-area-length-volume.js |
| headVolume | 26256 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 26257 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 26263 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 26274 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 26275 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 26288 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 26321 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 26335 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 26355 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 26378 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 26402 | 17 | — | 0330-shapes-area-length-volume.js |
| carlsonG | 26422 | 16 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 26439 | 4 | — | 0330-shapes-area-length-volume.js |
| geoNumber | 26444 | 4 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 26450 | 12 | — | 0330-shapes-area-length-volume.js |
| ellipsePerimeterNum | 26464 | 1 | — | 0330-shapes-area-length-volume.js |
| thinEllipse | 26465 | 10 | — | 0330-shapes-area-length-volume.js |
| tankTop | 26490 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 26516 | 11 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 26530 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 26554 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 26567 | 24 | — | 0330-shapes-area-length-volume.js |
| openShapes | 26594 | 534 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 27138 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 27144 | 1 | — | 0340-solid-from-a-profile.js |
| pfRises | 27148 | 1 | — | 0340-solid-from-a-profile.js |
| pfDec | 27149 | 1 | — | 0340-solid-from-a-profile.js |
| pfFrom | 27150 | 5 | — | 0340-solid-from-a-profile.js |
| pfPoints | 27156 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 27175 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 27233 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 27237 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 27243 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 27251 | 13 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 27264 | 202 | — | 0340-solid-from-a-profile.js |
| openStlSheet | 27469 | 50 | sheetResolve | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 27526 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 27529 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 27532 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 27533 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 27534 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 27560 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 27567 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 27579 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 27588 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 27608 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 27631 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 27637 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 27641 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 27660 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 27698 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 27742 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 27776 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 27778 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 27779 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 27785 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 27787 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 27799 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 27812 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 27824 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 27835 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 27854 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 27867 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 27889 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 27896 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 27908 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 27913 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 27958 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 27986 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 28001 | 35 | — | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 28049 | 247 | — | 0370-volume-from-measured-values.js |
| showSphere | 28297 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 28322 | 14 | — | 0380-user-definitions.js |
| noteNames | 28337 | 10 | — | 0380-user-definitions.js |
| saveDefinition | 28356 | 8 | — | 0380-user-definitions.js |
| noArgument | 28365 | 1 | — | 0380-user-definitions.js |
| savedForm | 28367 | 5 | — | 0380-user-definitions.js |
| defineAgain | 28372 | 30 | — | 0380-user-definitions.js |
| renameDef | 28406 | 9 | — | 0380-user-definitions.js |
| keepSaved | 28417 | 5 | — | 0380-user-definitions.js |
| defsNow | 28467 | 4 | — | 0380-user-definitions.js |
| definitionBack | 28473 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 28489 | 1 | — | 0380-user-definitions.js |
| openDefs | 28490 | 154 | — | 0380-user-definitions.js |
| updateVarsBtn | 28645 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 28653 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 28672 | 9 | — | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 28707 | 1 | — | 0400-history-search-selection.js |
| foundLines | 28718 | 1 | — | 0400-history-search-selection.js |
| selectFound | 28719 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 28731 | 6 | — | 0400-history-search-selection.js |
| closeHistSearch | 28738 | 7 | histQuery | 0400-history-search-selection.js |
| filterSoon | 28747 | 4 | — | 0400-history-search-selection.js |
| filterHistory | 28751 | 27 | — | 0400-history-search-selection.js |
| fitSelBar | 28799 | 9 | — | 0400-history-search-selection.js |
| openHistSelect | 28811 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 28832 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 28844 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 28857 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 28870 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 28871 | 31 | — | 0400-history-search-selection.js |
| selKey | 28907 | 1 | — | 0400-history-search-selection.js |
| selJudge | 28908 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 28932 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 28957 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 28965 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 28994 | 6 | — | 0400-history-search-selection.js |
| sameUnit | 29001 | 12 | — | 0400-history-search-selection.js |
| numbersOf | 29015 | 15 | — | 0400-history-search-selection.js |
| putSum | 29031 | 35 | — | 0400-history-search-selection.js |
| selMore | 29066 | 37 | — | 0400-history-search-selection.js |
| numbersTo | 29104 | 5 | — | 0400-history-search-selection.js |
| copySelected | 29109 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 29121 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 29122 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 29138 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 29147 | 24 | — | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 29184 | 12 | — | 0410-memory-keys.js |
| memDecimal | 29198 | 7 | — | 0410-memory-keys.js |
| showMemory | 29205 | 12 | — | 0410-memory-keys.js |
| memOp | 29223 | 19 | memory | 0410-memory-keys.js |
| unitNow | 29243 | 1 | — | 0410-memory-keys.js |
| memRecall | 29252 | 3 | — | 0410-memory-keys.js |
| memAdd | 29257 | 28 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS_251 | 29331 | 5 | — | 0420-what-is-new.js |
| NEWS_25 | 29336 | 13 | — | 0420-what-is-new.js |
| NEWS_24 | 29351 | 17 | — | 0420-what-is-new.js |
| NEWS_231 | 29369 | 15 | — | 0420-what-is-new.js |
| NEWS_23 | 29384 | 17 | — | 0420-what-is-new.js |
| NEWS_221 | 29401 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 29406 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 29423 | 9 | — | 0420-what-is-new.js |
| newsOlder | 29433 | 5 | — | 0420-what-is-new.js |
| CARDS | 29440 | 10 | — | 0420-what-is-new.js |
| tryTextbook | 29451 | 5 | — | 0420-what-is-new.js |
| closeNews | 29458 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 29459 | 29 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 29503 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 29526 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 29527 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 29530 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 29541 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 29543 | 4 | — | 0430-display-digits-per-screen.js |
| deviceRegion | 29571 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 29577 | 7 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 29585 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 29590 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 29599 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 29649 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 29651 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 29667 | 6 | — | 0430-display-digits-per-screen.js |
| ruleDigits | 29677 | 7 | — | 0430-display-digits-per-screen.js |
| digitsMark | 29687 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| leastWhy | 29695 | 1 | — | 0430-display-digits-per-screen.js |
| fmtDigits | 29697 | 13 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 29718 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 29740 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 29758 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 29767 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 29784 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 29787 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 29793 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 29802 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 29812 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 29823 | 22 | — | 0430-display-digits-per-screen.js |
| roundedResult | 29848 | 4 | — | 0430-display-digits-per-screen.js |
| roundedSigns | 29852 | 5 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 29859 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 29880 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 29881 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 29895 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 29901 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 29907 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 29922 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 30026 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 30033 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 30061 | 4 | — | 0440-everyday-calculations.js |
| readBox | 30067 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 30076 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 30083 | 4 | — | 0440-everyday-calculations.js |
| monthsOf | 30090 | 1 | — | 0440-everyday-calculations.js |
| decOf | 30096 | 3 | — | 0440-everyday-calculations.js |
| decShown | 30101 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 30106 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 30107 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 30108 | 7 | — | 0440-everyday-calculations.js |
| numBox | 30117 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 30122 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 30133 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 30140 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 30164 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 30167 | 12 | — | 0440-everyday-calculations.js |
| notNumber | 30181 | 1 | — | 0440-everyday-calculations.js |
| oddBox | 30182 | 4 | — | 0440-everyday-calculations.js |
| toolSaved | 30191 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 30222 | 1 | — | 0440-everyday-calculations.js |
| taxRates | 30232 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 30237 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 30240 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 30243 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 30247 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 30258 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 30277 | 239 | — | 0440-everyday-calculations.js |
| showTable | 30518 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 30535 | 1 | — | 0440-everyday-calculations.js |
| csvText | 30537 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 30545 | 3 | — | 0440-everyday-calculations.js |
| linesOfCsv | 30549 | 7 | — | 0440-everyday-calculations.js |
| csvKeys | 30556 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 30565 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 30572 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 30579 | 14 | — | 0440-everyday-calculations.js |
| ROUNDING | 30602 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 30603 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 30607 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 30619 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 30633 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 30695 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 30728 | 79 | — | 0440-everyday-calculations.js |
| splitExact | 30815 | 13 | — | 0440-everyday-calculations.js |
| moneyExamples | 30832 | 4 | — | 0440-everyday-calculations.js |
| amountSaid | 30837 | 6 | — | 0440-everyday-calculations.js |
| openSplitTool | 30843 | 33 | — | 0440-everyday-calculations.js |
| fxOf | 30881 | 1 | — | 0440-everyday-calculations.js |
| fxMul | 30883 | 1 | — | 0440-everyday-calculations.js |
| fxPow | 30885 | 1 | — | 0440-everyday-calculations.js |
| fxRoot12 | 30888 | 6 | — | 0440-everyday-calculations.js |
| bigMoney | 30895 | 1 | — | 0440-everyday-calculations.js |
| grown | 30898 | 1 | — | 0440-everyday-calculations.js |
| openLoanTool | 30900 | 77 | — | 0440-everyday-calculations.js |
| yearLabel | 30980 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 30982 | 34 | — | 0440-everyday-calculations.js |
| investLine | 31022 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 31029 | 1 | — | 0445-everyday-calculations-2.js |
| money | 31031 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 31032 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 31034 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 31034 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 31036 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 31038 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 31041 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 31045 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 31045 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 31047 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 31048 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 31049 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 31051 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 31053 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 31066 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 31070 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 31071 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 31075 | 57 | — | 0445-everyday-calculations-2.js |
| buyLine | 31134 | 12 | — | 0445-everyday-calculations-2.js |
| buyLines | 31146 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 31156 | 92 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 31254 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 31328 | 49 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 31379 | 76 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 31456 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 31500 | 10 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 31510 | 58 | — | 0445-everyday-calculations-2.js |
| eraOf | 31572 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 31579 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 31581 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 31601 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 31602 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 31603 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 31605 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 31608 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 31609 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 31655 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 31670 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 31674 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 31680 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 31686 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| CONV_KINDS | 31733 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 31749 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 31751 | 5 | — | 0460-statistics-1.js |
| statNum | 31757 | 12 | — | 0460-statistics-1.js |
| statNumAll | 31772 | 5 | — | 0460-statistics-1.js |
| statVal | 31781 | 4 | — | 0460-statistics-1.js |
| statPlain | 31793 | 3 | — | 0460-statistics-1.js |
| statTextTo | 31804 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 31816 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 31828 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 31841 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 31848 | 4 | — | 0460-statistics-1.js |
| statMedian | 31858 | 1 | — | 0460-statistics-1.js |
| statSum | 31862 | 5 | — | 0460-statistics-1.js |
| statDevs | 31869 | 4 | — | 0460-statistics-1.js |
| statOne | 31874 | 17 | — | 0460-statistics-1.js |
| allSame | 31894 | 1 | — | 0460-statistics-1.js |
| statLine | 31897 | 17 | — | 0460-statistics-1.js |
| statR2 | 31917 | 9 | — | 0460-statistics-1.js |
| statModels | 31927 | 112 | — | 0460-statistics-1.js |
| NOTE_EX | 32052 | 5 | — | 0460-statistics-1.js |
| noteAmount | 32066 | 1 | — | 0460-statistics-1.js |
| notePut | 32067 | 1 | — | 0460-statistics-1.js |
| noteSum | 32068 | 1 | — | 0460-statistics-1.js |
| cellPut | 32071 | 1 | — | 0460-statistics-1.js |
| cellSum | 32072 | 1 | — | 0460-statistics-1.js |
| noteExpand | 32073 | 21 | — | 0460-statistics-1.js |
| slipKey | 32122 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 32124 | 155 | — | 0460-statistics-1.js |
| importDecode | 32296 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 32314 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 32335 | 7 | — | 0460-statistics-1.js |
| importParse | 32343 | 33 | — | 0460-statistics-1.js |
| importFailText | 32376 | 12 | — | 0460-statistics-1.js |
| messageSheet | 32390 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 32405 | 74 | statImport | 0460-statistics-1.js |
| openImportFile | 32481 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 32505 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 32511 | 2 | — | 0460-statistics-1.js |
| noteWord | 32515 | 1 | — | 0460-statistics-1.js |
| noteUses | 32517 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 32531 | 708 | statImport | 0460-statistics-1.js |
| statLgamma | 33244 | 9 | — | 0470-statistics-2.js |
| DISTS | 33254 | 7 | — | 0470-statistics-2.js |
| distCheck | 33263 | 7 | — | 0470-statistics-2.js |
| distPdf | 33271 | 14 | — | 0470-statistics-2.js |
| distMoments | 33306 | 7 | — | 0470-statistics-2.js |
| distRange | 33313 | 8 | — | 0470-statistics-2.js |
| distExpr | 33327 | 14 | — | 0470-statistics-2.js |
| chisqQuantile | 33342 | 12 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 33362 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 33405 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 33433 | 15 | — | 0470-statistics-2.js |
| niceTicks | 33449 | 8 | — | 0470-statistics-2.js |
| tickNum | 33457 | 1 | — | 0470-statistics-2.js |
| binStep | 33461 | 10 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 33472 | 1 | — | 0470-statistics-2.js |
| fitLocked | 33474 | 1 | — | 0470-statistics-2.js |
| statsNow | 33480 | 1 | — | 0470-statistics-2.js |
| statsWith | 33487 | 7 | — | 0470-statistics-2.js |
| statOneDec | 33499 | 20 | — | 0470-statistics-2.js |
| statSqrt | 33522 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 33536 | 752 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| fuelAsk | 34292 | 4 | — | 0470-statistics-2.js |
| fuelQuot | 34298 | 5 | — | 0470-statistics-2.js |
| unitKind | 34316 | 1 | — | 0470-statistics-2.js |
| convUnits | 34319 | 1 | — | 0470-statistics-2.js |
| unitShort | 34321 | 1 | — | 0470-statistics-2.js |
| unitName | 34323 | 1 | — | 0470-statistics-2.js |
| unitMeasures | 34325 | 1 | — | 0470-statistics-2.js |
| unitKindName | 34326 | 1 | — | 0470-statistics-2.js |
| unitGroup | 34328 | 1 | — | 0470-statistics-2.js |
| unitBeside | 34330 | 4 | — | 0470-statistics-2.js |
| plainText | 34340 | 1 | — | 0470-statistics-2.js |
| currencyPlaces | 34342 | 6 | — | 0470-statistics-2.js |
| currencySign | 34349 | 6 | — | 0470-statistics-2.js |
| currencyOtherSigns | 34356 | 5 | — | 0470-statistics-2.js |
| unitFlag | 34362 | 1 | — | 0470-statistics-2.js |
| usualUnits | 34364 | 2 | — | 0470-statistics-2.js |
| lastUnits | 34367 | 1 | — | 0470-statistics-2.js |
| unitParts | 34369 | 13 | — | 0470-statistics-2.js |
| unitWords | 34383 | 1 | — | 0470-statistics-2.js |
| unitFind | 34385 | 21 | — | 0470-statistics-2.js |
| pickUnit | 34407 | 33 | — | 0470-statistics-2.js |
| openConverter | 34442 | 5 | — | 0470-statistics-2.js |
| convertPane | 34454 | 6 | — | 0470-statistics-2.js |
| buildConverter | 34461 | 260 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolMatches | 34925 | 7 | — | 0480-tools-1.js |
| toolTexts | 34937 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 34950 | 1 | — | 0480-tools-1.js |
| loadIT0 | 34959 | 4 | — | 0480-tools-1.js |
| toolMoment | 34968 | 1 | — | 0480-tools-1.js |
| toolCopy | 34969 | 1 | — | 0480-tools-1.js |
| toolKeep | 34970 | 1 | — | 0480-tools-1.js |
| toolMemo | 34972 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 34973 | 1 | — | 0480-tools-1.js |
| itApi | 34974 | 8 | — | 0480-tools-1.js |
| loadCAD | 34983 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 34989 | 4 | — | 0480-tools-1.js |
| cadApi | 34993 | 12 | — | 0480-tools-1.js |
| openCAD | 35005 | 4 | — | 0480-tools-1.js |
| pickCad | 35011 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 35036 | 8 | — | 0480-tools-1.js |
| cadArrived | 35044 | 26 | — | 0480-tools-1.js |
| loadAR | 35071 | 1 | — | 0480-tools-1.js |
| loadAR0 | 35074 | 4 | — | 0480-tools-1.js |
| arApi | 35080 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 35087 | 3 | — | 0480-tools-1.js |
| loadTech | 35093 | 4 | — | 0480-tools-1.js |
| jsonOf | 35097 | 1 | — | 0480-tools-1.js |
| techApi | 35098 | 23 | — | 0480-tools-1.js |
| openTech | 35121 | 3 | — | 0480-tools-1.js |
| openToolLine | 35125 | 1 | — | 0480-tools-1.js |
| itKindOf | 35130 | 17 | — | 0480-tools-1.js |
| itWork | 35147 | 4 | — | 0480-tools-1.js |
| itPreview | 35152 | 8 | — | 0480-tools-1.js |
| itCommit | 35161 | 13 | — | 0480-tools-1.js |
| updateItBand | 35177 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 35193 | 3 | — | 0480-tools-1.js |
| useTool | 35196 | 12 | — | 0480-tools-1.js |
| toolRow | 35208 | 5 | — | 0480-tools-1.js |
| openTools | 35214 | 61 | — | 0480-tools-1.js |
| PH_CATS | 35284 | 2 | — | 0480-tools-1.js |
| PV | 35287 | 23 | — | 0480-tools-1.js |
| PHYS | 35312 | 146 | — | 0480-tools-1.js |
| typedSig | 35460 | 8 | — | 0480-tools-1.js |
| sigRound | 35472 | 17 | — | 0480-tools-1.js |
| unitShow | 35490 | 1 | — | 0480-tools-1.js |
| supNum | 35491 | 1 | — | 0480-tools-1.js |
| unitDim | 35494 | 8 | — | 0480-tools-1.js |
| closedExpr | 35505 | 1 | — | 0480-tools-1.js |
| physValue | 35506 | 16 | — | 0480-tools-1.js |
| physParse | 35523 | 6 | — | 0480-tools-1.js |
| physAsk | 35542 | 1 | — | 0480-tools-1.js |
| physGate | 35544 | 25 | — | 0480-tools-1.js |
| physSolve | 35569 | 52 | — | 0480-tools-1.js |
| openPhysicsTool | 35621 | 189 | — | 0480-tools-1.js |
| PR_UNITS | 35818 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 35819 | 1 | — | 0480-tools-1.js |
| prRng | 35822 | 5 | — | 0480-tools-1.js |
| prGcd | 35827 | 1 | — | 0480-tools-1.js |
| prQ | 35828 | 1 | — | 0480-tools-1.js |
| prQtext | 35829 | 1 | — | 0480-tools-1.js |
| prPoly | 35832 | 9 | — | 0480-tools-1.js |
| prMake | 35842 | 75 | — | 0480-tools-1.js |
| prSteps | 35918 | 1 | — | 0480-tools-1.js |
| prAsk | 35919 | 6 | — | 0480-tools-1.js |
| prAnswer | 35926 | 8 | — | 0480-tools-1.js |
| prParts | 35935 | 7 | — | 0480-tools-1.js |
| prJudge | 35943 | 23 | — | 0480-tools-1.js |
| prHint | 35967 | 11 | — | 0480-tools-1.js |
| prRedo | 35978 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 35979 | 1 | — | 0480-tools-1.js |
| prRedoDel | 35980 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 35984 | 2 | — | 0480-tools-1.js |
| prIsIT | 35986 | 1 | — | 0480-tools-1.js |
| prSub | 35987 | 1 | — | 0480-tools-1.js |
| prGroup4 | 35988 | 1 | — | 0480-tools-1.js |
| prMakeIT | 35989 | 76 | — | 0480-tools-1.js |
| prAskIT | 36065 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 36091 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 36103 | 18 | — | 0480-tools-1.js |
| prHintIT | 36122 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 36150 | 32 | — | 0480-tools-1.js |
| itGoName | 36298 | 6 | — | 0490-tools-2.js |
| itGo | 36304 | 4 | — | 0490-tools-2.js |
| itIndexInto | 36309 | 23 | — | 0490-tools-2.js |
| openITIndex | 36332 | 12 | — | 0490-tools-2.js |
| prPrintPage | 36346 | 13 | — | 0490-tools-2.js |
| prPrint | 36359 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 36369 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 36479 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 36563 | 1 | — | 0490-tools-2.js |
| cardOf | 36572 | 1 | — | 0490-tools-2.js |
| levelName | 36573 | 1 | — | 0490-tools-2.js |
| openLearn | 36574 | 31 | — | 0490-tools-2.js |
| cardGraph | 36606 | 37 | — | 0490-tools-2.js |
| cardExample | 36647 | 18 | — | 0490-tools-2.js |
| cardSection | 36665 | 1 | — | 0490-tools-2.js |
| symLearned | 36682 | 1 | — | 0490-tools-2.js |
| symDictInto | 36683 | 25 | — | 0490-tools-2.js |
| symExample | 36712 | 7 | — | 0490-tools-2.js |
| symSlider | 36720 | 28 | — | 0490-tools-2.js |
| openSymCard | 36749 | 25 | — | 0490-tools-2.js |
| openSymPractice | 36776 | 33 | — | 0490-tools-2.js |
| openCard | 36810 | 35 | — | 0490-tools-2.js |
| autoArgs | 36846 | 1 | — | 0490-tools-2.js |
| openAutoCard | 36847 | 27 | — | 0490-tools-2.js |
| keyWhere | 36878 | 8 | — | 0490-tools-2.js |
| howShown | 36886 | 1 | — | 0490-tools-2.js |
| howGo | 36887 | 1 | — | 0490-tools-2.js |
| howRow | 36888 | 9 | — | 0490-tools-2.js |
| cardForLine | 36898 | 24 | — | 0490-tools-2.js |
| cardKeys | 36923 | 1 | — | 0490-tools-2.js |
| cardHow | 36928 | 7 | — | 0490-tools-2.js |
| lsE | 36936 | 1 | — | 0490-tools-2.js |
| lsS | 36937 | 1 | — | 0490-tools-2.js |
| ownText | 36939 | 1 | — | 0490-tools-2.js |
| lessonFill | 36950 | 10 | — | 0490-tools-2.js |
| prHow | 36962 | 1 | — | 0490-tools-2.js |
| unitSheet | 36965 | 10 | — | 0490-tools-2.js |
| newestLine | 36978 | 1 | — | 0490-tools-2.js |
| openToolId | 36979 | 1 | — | 0490-tools-2.js |
| open3dTry | 36981 | 7 | — | 0490-tools-2.js |
| needLine | 36988 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 36989 | 36 | — | 0490-tools-2.js |
| openAppCard | 37025 | 9 | — | 0490-tools-2.js |
| ownFormulas | 37044 | 4 | — | 0490-tools-2.js |
| openAreaTool | 37049 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 37057 | 7 | — | 0490-tools-2.js |
| TYPED_FORMS | 37067 | 22 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 37101 | 8 | — | 0500-lists.js |
| openLists | 37109 | 6 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 37133 | 2 | — | 0510-result-actions.js |
| copyActs | 37135 | 1 | — | 0510-result-actions.js |
| valueSheet | 37136 | 6 | — | 0510-result-actions.js |
| resultSheet | 37150 | 11 | — | 0510-result-actions.js |
| shownToEngine | 37163 | 7 | — | 0510-result-actions.js |
| keepResult | 37178 | 8 | — | 0510-result-actions.js |
| keepResultLine | 37188 | 51 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| settingsSearch | 37372 | 24 | — | 0520-settings.js |
| openSettings | 37396 | 209 | S, lastSaved | 0520-settings.js |
| settingsChanged | 37605 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| chipNeeded | 37647 | 1 | — | 0520-settings.js |
| updateChips | 37648 | 12 | — | 0520-settings.js |
| fitBar | 37668 | 6 | — | 0520-settings.js |
| fitEntry | 37693 | 33 | — | 0520-settings.js |
| fieldInSight | 37728 | 6 | — | 0520-settings.js |
| setPrecisionNow | 37738 | 10 | — | 0520-settings.js |
| precisionOther | 37749 | 6 | — | 0520-settings.js |
| cycle | 37755 | 7 | — | 0520-settings.js |
| quickNow | 37766 | 1 | — | 0520-settings.js |
| quickSheet | 37767 | 21 | sheetResolve | 0520-settings.js |
| setQuick | 37789 | 6 | — | 0520-settings.js |
| saveSettings | 37800 | 7 | lastSaved | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 37818 | 5 | — | 0530-about.js |
| shareApp | 37824 | 6 | — | 0530-about.js |
| sendFeedback | 37832 | 9 | — | 0530-about.js |
| openAbout | 37841 | 53 | — | 0530-about.js |
| loadLicenses | 37895 | 10 | — | 0530-about.js |
| openLicenses | 37905 | 25 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 37934 | 1 | — | 0540-pro.js |
| proPrompt | 37940 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 37977 | 5 | — | 0540-pro.js |
| openTerms | 37985 | 1 | — | 0540-pro.js |
| cautionLine | 37991 | 4 | — | 0540-pro.js |
| joinSentences | 37996 | 4 | — | 0540-pro.js |
| PRO_FIXED | 38001 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 38013 | 1 | — | 0540-pro.js |
| PRO_LINE | 38015 | 24 | — | 0540-pro.js |
| PRO_INFO | 38040 | 32 | — | 0540-pro.js |
| proFeatures | 38076 | 7 | — | 0540-pro.js |
| proIco | 38106 | 6 | — | 0540-pro.js |
| freeFeatures | 38113 | 6 | — | 0540-pro.js |
| openPro | 38119 | 7 | — | 0540-pro.js |
| proStrip | 38130 | 18 | — | 0540-pro.js |
| fillPro | 38148 | 78 | — | 0540-pro.js |
| buyPro | 38226 | 4 | — | 0540-pro.js |
| restorePro | 38230 | 5 | — | 0540-pro.js |
| proChanged | 38236 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 38252 | 30 | — | 0550-export.js |
| plainNumber | 38287 | 4 | — | 0550-export.js |
| clearHistImport | 38299 | 4 | histImport | 0550-export.js |
| importHistory | 38303 | 6 | histImport | 0550-export.js |
| csvContext | 38324 | 6 | — | 0550-export.js |
| readContext | 38330 | 13 | — | 0550-export.js |
| mapSnapshot | 38343 | 1 | — | 0550-export.js |
| fitFormOk | 38348 | 1 | — | 0550-export.js |
| histArith | 38349 | 1 | — | 0550-export.js |
| histValueOk | 38350 | 1 | — | 0550-export.js |
| saysExact | 38353 | 1 | — | 0550-export.js |
| keptValueOk | 38354 | 1 | — | 0550-export.js |
| histDec | 38362 | 1 | — | 0550-export.js |
| histStale | 38373 | 1 | — | 0550-export.js |
| histOwn | 38375 | 1 | — | 0550-export.js |
| histKindCell | 38376 | 1 | — | 0550-export.js |
| histValueCell | 38384 | 1 | — | 0550-export.js |
| histSolFits | 38387 | 9 | — | 0550-export.js |
| histValueFits | 38399 | 21 | — | 0550-export.js |
| histToolFromFile | 38424 | 15 | — | 0550-export.js |
| exprForm | 38443 | 1 | — | 0550-export.js |
| histKeyExpr | 38444 | 1 | — | 0550-export.js |
| histFromComma | 38446 | 7 | — | 0550-export.js |
| histFromFile | 38457 | 6 | — | 0550-export.js |
| histExprFromFile | 38466 | 4 | — | 0550-export.js |
| histMinute | 38472 | 1 | — | 0550-export.js |
| histFileSame | 38485 | 23 | — | 0550-export.js |
| histAnswerKey | 38511 | 6 | — | 0550-export.js |
| histSameLine | 38520 | 2 | — | 0550-export.js |
| renumberRead | 38526 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 38541 | 6 | — | 0550-export.js |
| parseHistoryFile | 38548 | 102 | — | 0550-export.js |
| histCsvKey | 38675 | 1 | — | 0550-export.js |
| readHistoryFile | 38684 | 85 | histPinned | 0550-export.js |
| historyFileText | 38773 | 1 | — | 0550-export.js |
| exportHistory | 38776 | 18 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 38800 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 38805 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 38813 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 38823 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 38829 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 38838 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 38856 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 38886 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 38909 | 7 | — | 0560-quick-ways-into-the.js |
| saveText | 38921 | 11 | savingWhat | 0560-quick-ways-into-the.js |
| fileSaved | 38932 | 15 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 38973 | 7 | — | 0570-back-pause.js |
| resetKeys | 38984 | 5 | — | 0570-back-pause.js |
| resetSheet | 38989 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 39014 | 12 | — | 0570-back-pause.js |
| undoReady | 39028 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 39032 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 39034 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 39037 | 7 | — | 0570-back-pause.js |
| resetAll | 39044 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 39074 | 5 | — | 0570-back-pause.js |
| putBackDefs | 39083 | 23 | — | 0570-back-pause.js |
| defsOf | 39106 | 1 | — | 0570-back-pause.js |
| namesGone | 39108 | 10 | — | 0570-back-pause.js |
| putBackLater | 39121 | 7 | — | 0570-back-pause.js |
| lostSheet | 39130 | 10 | — | 0570-back-pause.js |
| resetUndo | 39140 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 39201 | 7 | — | 0570-back-pause.js |
| backupPartOf | 39210 | 4 | — | 0570-back-pause.js |
| plainObj | 39214 | 1 | — | 0570-back-pause.js |
| keptInner | 39216 | 1 | — | 0570-back-pause.js |
| nameOk | 39218 | 1 | — | 0570-back-pause.js |
| textOk | 39219 | 1 | — | 0570-back-pause.js |
| defVarOk | 39220 | 1 | — | 0570-back-pause.js |
| defFuncOk | 39221 | 1 | — | 0570-back-pause.js |
| symIdsOk | 39224 | 2 | — | 0570-back-pause.js |
| backupValue | 39227 | 57 | — | 0570-back-pause.js |
| backupCheck | 39287 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 39336 | 4 | — | 0570-back-pause.js |
| utf8Size | 39361 | 10 | — | 0570-back-pause.js |
| megabytes | 39371 | 1 | — | 0570-back-pause.js |
| groupedInt | 39372 | 1 | — | 0570-back-pause.js |
| backupOver | 39374 | 35 | — | 0570-back-pause.js |
| backupData | 39410 | 24 | — | 0570-back-pause.js |
| backupExport | 39434 | 31 | — | 0570-back-pause.js |
| backupSaved | 39466 | 12 | — | 0570-back-pause.js |
| backupImportPick | 39480 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 39498 | 13 | — | 0570-back-pause.js |
| backupArrived | 39512 | 7 | — | 0570-back-pause.js |
| backupSheet | 39520 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 39550 | 1 | — | 0570-back-pause.js |
| defineEach | 39552 | 13 | — | 0570-back-pause.js |
| backupApply | 39565 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 39616 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 39617 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 39650 | 3 | — | 0580-boot.js |
| activeSkin | 39653 | 1 | — | 0580-boot.js |
| skinFace | 39655 | 6 | — | 0580-boot.js |
| openSettingAt | 39662 | 8 | — | 0580-boot.js |
| openThemes | 39671 | 5 | — | 0580-boot.js |
| closeSkinTip | 39681 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 39682 | 21 | skinTip | 0580-boot.js |
| tellBars | 39706 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 39716 | 7 | — | 0580-boot.js |
| addKeyHint | 39724 | 4 | — | 0580-boot.js |
| syncKeyHints | 39728 | 6 | — | 0580-boot.js |
| fitKeyHints | 39736 | 13 | — | 0580-boot.js |
| applyTheme | 39750 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 39781 | 18 | ratesTime | 0580-boot.js |
| localizeStatic | 39806 | 18 | — | 0580-boot.js |
| chooseLanguage | 39827 | 5 | — | 0580-boot.js |
| langAutoLabel | 39833 | 5 | — | 0580-boot.js |
| langAutoNote | 39838 | 1 | — | 0580-boot.js |
| setLanguage | 39839 | 27 | — | 0580-boot.js |
| laterScript | 39895 | 23 | — | 0580-boot.js |
| holdTaps | 39920 | 18 | — | 0580-boot.js |
| readKatex | 39939 | 19 | — | 0580-boot.js |
| wordsMoved | 39962 | 7 | — | 0580-boot.js |
| afterStart | 39969 | 1 | — | 0580-boot.js |
| boot | 39970 | 38 | — | 0580-boot.js |
| startEngine | 40010 | 1 | engineTry | 0580-boot.js |
| tryEngine | 40012 | 47 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
| bootInTwo | 40059 | 7 | — | 0580-boot.js |
