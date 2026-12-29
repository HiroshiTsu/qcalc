# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 39,705、ページの関数の一番上の関数 1,822、共有の変数（let）121。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 25017 | 786 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 33246 | 750 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 32241 | 708 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 26437 | 534 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5980 | 270 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| buildConverter | 34169 | 258 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| modelOverlay | 24761 | 251 | 3D plot | 0310-3d-plot-3.js |
| openSections | 27892 | 247 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| simpleTool | 30026 | 220 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openPlot | 15084 | 213 | sliders (1.15.0) | 0190-sliders.js |
| openSettings | 37031 | 208 | settings | 0520-settings.js |
| curveSolidShape | 18469 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 27107 | 202 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 23846 | 196 | 3D plot | 0310-3d-plot-3.js |
| openWhole | 9966 | 189 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 21152 | 189 | 3D plot | 0290-3d-plot-1.js |
| openPhysicsTool | 35320 | 189 | tools | 0480-tools-1.js |
| surfacePaint | 22839 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 21924 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 18692 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| applyHistEdit | 12465 | 161 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| liquidMesh | 23638 | 161 | 3D plot | 0300-3d-plot-2.js |
| notePasteRead | 31834 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 28328 | 154 | user definitions | 0380-user-definitions.js |
| buildVolume3d | 19256 | 146 | volume (3D graph) | 0260-volume.js |
| PHYS | 35015 | 146 | tools | 0480-tools-1.js |
| revShells | 17948 | 145 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| buildRevolution | 18212 | 143 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| casTry | 5278 | 142 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| setupPlotGestures | 15788 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 12635 | 20 | 18 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1953 | 8 | 10 | addToolLine, commitWork, keepResultLine, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2950 | 17 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| histNo | 1774 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 11706 | 41 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1960 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2453 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| ratesTime | 28509 | 5 | 3 | autoUpdateRates, openRates, tryEngine |
| olderLeft | 9074 | 4 | 3 | commitWork, drawOlder, renderHistory |
| selLast | 28622 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 32113 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1957 | 60 | 2 | keepLine, releaseKept |
| histSel | 1934 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1962 | 8 | 2 | liveCell, liveCellOff |
| page | 2244 | 8 | 2 | setPage, settingsChanged |
| sugData | 13825 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1936 | 5 | 2 | memAdd, memOp |
| backupTip | 39231 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1934 | 4 | 2 | closeNews, showNews |
| fromBand | 1963 | 4 | 2 | hideFromBand, showFromBand |
| committing | 5902 | 4 | 2 | commit, commitWork |
| stopping | 5902 | 4 | 2 | commit, commitWork |
| ansLater | 584 | 3 | 2 | ansAgain, ansBack |
| skinTip | 39296 | 3 | 2 | closeSkinTip, maybeSkinTip |
| toastTimer | 352 | 2 | 2 | hideToast, toast |
| histQuery | 1934 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1962 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 2033 | 2 | 2 | autoFold, foldKeys |
| refitT | 917 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 1003 | 1 | 2 | openSettings, saveSettings |
| previewAgain | 3744 | 1 | 2 | runPreview, stopPreview |
| commitWaiting | 5902 | 1 | 2 | commitWork, tryEngine |
| nextOpts | 13146 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 13825 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 37925 | 1 | 2 | clearHistImport, importHistory |
| savingWhat | 38539 | 1 | 2 | fileSaved, saveText |
| S | 966 | 80 | 1 | openSettings |
| NF | 1035 | 46 | 1 | applyNumFmt |
| commaMode | 1035 | 31 | 1 | applyNumFmt |
| engineReady | 3744 | 13 | 1 | tryEngine |
| ansNos | 1792 | 10 | 1 | setAnsNos |
| PRO | 1332 | 6 | 1 | proChanged |
| dualKeys | 2453 | 6 | 1 | applyDualKeys |
| keysFolded | 2497 | 6 | 1 | foldKeys |
| rpnKeys | 2408 | 5 | 1 | buildKeypad |
| histTouching | 1976 | 4 | 1 | histTouchEnd |
| digitsSeen | 29442 | 4 | 1 | digitsMark |
| histReveal | 1966 | 3 | 1 | revealHistLine |
| pinch | 2093 | 3 | 1 | bindPinch |
| engineName | 37437 | 3 | 1 | tryEngine |
| ansFromPage | 594 | 2 | 1 | setAnsFromPage |
| progEl | 2625 | 2 | 1 | progBand |
| rpnEl | 2825 | 2 | 1 | rpnPaint |
| previewTimer | 3744 | 2 | 1 | exprChanged |
| busyTimer | 5902 | 2 | 1 | commitWork |
| flashTimer | 6273 | 2 | 1 | flashRecorded |
| iRad | 16202 | 2 | 1 | computeCurveSolid |
| engineError | 37437 | 2 | 1 | tryEngine |
| heldTimer | 383 | 1 | 1 | heldNote |
| fitScales | 917 | 1 | 1 | applyTextSize |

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
| formatProblem | 1283 | 37 | — | 0050-number-format.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| readPro | 1333 | 8 | — | 0060-pro.js |
| proOffered | 1341 | 1 | — | 0060-pro.js |
| hasPro | 1342 | 1 | — | 0060-pro.js |
| proGate | 1413 | 6 | — | 0060-pro.js |
| maxPrecision | 1419 | 1 | — | 0060-pro.js |
| try3dLeft | 1429 | 4 | — | 0060-pro.js |
| can3d | 1433 | 1 | — | 0060-pro.js |
| may3d | 1435 | 1 | — | 0060-pro.js |
| open3dOk | 1437 | 6 | — | 0060-pro.js |
| startTry3d | 1443 | 6 | — | 0060-pro.js |
| endTry3d | 1450 | 7 | — | 0060-pro.js |
| showTry3d | 1457 | 1 | — | 0060-pro.js |
| trycadLeft | 1462 | 1 | — | 0060-pro.js |
| trycadMark | 1466 | 1 | — | 0060-pro.js |
| trycadWasOn | 1467 | 1 | — | 0060-pro.js |
| cadOk | 1468 | 12 | — | 0060-pro.js |
| endTrycad | 1480 | 6 | — | 0060-pro.js |
| left3d | 1488 | 6 | — | 0060-pro.js |
| reviewApi | 1518 | 4 | — | 0060-pro.js |
| reviewRec | 1522 | 1 | — | 0060-pro.js |
| installTime | 1530 | 6 | — | 0060-pro.js |
| reviewWhy | 1537 | 22 | — | 0060-pro.js |
| reviewMoment | 1560 | 6 | — | 0060-pro.js |
| askReview | 1566 | 6 | — | 0060-pro.js |
| reviewNote | 1572 | 1 | — | 0060-pro.js |
| noteUse | 1578 | 5 | — | 0060-pro.js |
| countGoodAnswer | 1583 | 9 | — | 0060-pro.js |
| reviewDone | 1593 | 7 | — | 0060-pro.js |
| decimalsOnly | 1607 | 1 | — | 0060-pro.js |
| withFraction | 1609 | 1 | — | 0060-pro.js |
| optsFor | 1610 | 4 | — | 0060-pro.js |
| addNotes | 1617 | 4 | — | 0060-pro.js |
| exactBeside | 1624 | 4 | — | 0060-pro.js |
| plainerForms | 1628 | 19 | — | 0060-pro.js |
| engineOpts | 1647 | 7 | — | 0060-pro.js |
| timeLimit | 1679 | 3 | — | 0060-pro.js |

### history

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fitHistory | 1697 | 14 | — | 0070-history.js |
| histLineCheck | 1739 | 16 | — | 0070-history.js |
| validAnsNo | 1755 | 1 | — | 0070-history.js |
| histNoOf | 1773 | 1 | — | 0070-history.js |
| numberLines | 1776 | 6 | histNo | 0070-history.js |
| ansSkip | 1791 | 1 | — | 0070-history.js |
| setAnsNos | 1800 | 4 | ansNos | 0070-history.js |
| ansOf | 1806 | 13 | — | 0070-history.js |
| ansFollowHistory | 1821 | 9 | — | 0070-history.js |
| ansOfNow | 1831 | 7 | — | 0070-history.js |
| keepAsAns | 1840 | 15 | — | 0070-history.js |
| ansAgain | 1855 | 22 | ansLater | 0070-history.js |
| ansNowIndex | 1878 | 6 | — | 0070-history.js |
| ansNowAt | 1885 | 6 | — | 0070-history.js |
| toAsk | 1906 | 1 | — | 0070-history.js |
| askUses | 1907 | 16 | — | 0070-history.js |
| saveHistoryNow | 1924 | 1 | — | 0070-history.js |
| trimHistory | 1927 | 6 | — | 0070-history.js |

### elements

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stickEnd | 1987 | 6 | histStickT | 0080-elements-1.js |
| histToEnd | 1993 | 1 | — | 0080-elements-1.js |
| histUser | 1994 | 1 | — | 0080-elements-1.js |
| pinHistHere | 1995 | 1 | histPinned | 0080-elements-1.js |
| markHistScrolled | 2021 | 4 | histScrolled | 0080-elements-1.js |
| autoFold | 2036 | 10 | autoFolded | 0080-elements-1.js |
| keysBackAtEnd | 2047 | 5 | histPinned, histStickTill, histStickY | 0080-elements-1.js |
| histTouchEnd | 2069 | 1 | histDragged, histFlingTill, histTouching, histUserTill | 0080-elements-1.js |
| keepHistEnd | 2075 | 5 | — | 0080-elements-1.js |
| pinchBusy | 2094 | 1 | — | 0080-elements-1.js |
| pinchApply | 2097 | 9 | — | 0080-elements-1.js |
| freezeLong | 2110 | 9 | — | 0080-elements-1.js |
| thawLong | 2119 | 1 | — | 0080-elements-1.js |
| bindPinch | 2120 | 26 | pinch, pinchDone, pinchTipTimer | 0080-elements-1.js |
| varText | 2230 | 1 | — | 0080-elements-1.js |
| makeKey | 2269 | 46 | — | 0080-elements-1.js |
| bindPress | 2318 | 25 | — | 0080-elements-1.js |
| openVarPop | 2346 | 12 | — | 0080-elements-1.js |
| placeVarPop | 2358 | 6 | — | 0080-elements-1.js |
| closeVarPop | 2364 | 1 | — | 0080-elements-1.js |
| symPage | 2368 | 23 | — | 0080-elements-1.js |
| symFields | 2392 | 12 | — | 0080-elements-1.js |
| buildKeypad | 2409 | 39 | naturalRow, rpnKeys | 0080-elements-1.js |
| applyDualKeys | 2455 | 17 | dualKeys, page2 | 0080-elements-1.js |
| compactKeys | 2478 | 1 | — | 0080-elements-1.js |
| applyCompactKeys | 2479 | 12 | — | 0080-elements-1.js |
| foldKeys | 2498 | 16 | autoFolded, keysFolded | 0080-elements-1.js |
| bindKeySwipes | 2514 | 35 | — | 0080-elements-1.js |
| setPage | 2549 | 13 | page, page2 | 0080-elements-1.js |
| renderPage | 2562 | 13 | — | 0080-elements-1.js |
| updateToolbar | 2575 | 9 | — | 0080-elements-1.js |
| progOn | 2595 | 1 | — | 0080-elements-1.js |
| progDigitOk | 2596 | 4 | — | 0080-elements-1.js |
| progType | 2601 | 7 | — | 0080-elements-1.js |
| progInt | 2609 | 5 | — | 0080-elements-1.js |
| progParts | 2614 | 11 | — | 0080-elements-1.js |
| progBand | 2626 | 10 | progEl | 0080-elements-1.js |
| progSave | 2636 | 1 | — | 0080-elements-1.js |
| rpnClean | 2652 | 10 | — | 0080-elements-1.js |
| rpnItem | 2663 | 8 | — | 0080-elements-1.js |
| rpnLine | 2672 | 1 | — | 0080-elements-1.js |
| rpnFill | 2674 | 6 | — | 0080-elements-1.js |
| rpnRenumber | 2681 | 7 | — | 0080-elements-1.js |
| rpnAllowed | 2688 | 1 | — | 0080-elements-1.js |
| rpnSave | 2690 | 1 | — | 0080-elements-1.js |
| rpnSnap | 2691 | 1 | — | 0080-elements-1.js |
| rpnKey | 2695 | 7 | — | 0080-elements-1.js |
| rpnArg | 2705 | 14 | — | 0080-elements-1.js |
| rpnWork | 2722 | 8 | commitUnc | 0080-elements-1.js |
| histEditing | 2732 | 1 | — | 0080-elements-1.js |
| rpnTake | 2733 | 16 | — | 0080-elements-1.js |
| rpnOp | 2749 | 25 | — | 0080-elements-1.js |
| rpnEnter | 2774 | 11 | — | 0080-elements-1.js |
| rpnSwap | 2785 | 11 | — | 0080-elements-1.js |
| rpnDrop | 2796 | 6 | — | 0080-elements-1.js |
| rpnUndo | 2802 | 7 | — | 0080-elements-1.js |
| rpnShown | 2813 | 12 | — | 0080-elements-1.js |
| rpnPaint | 2826 | 29 | rpnEl | 0080-elements-1.js |
| fitRpn | 2855 | 1 | — | 0080-elements-1.js |
| openProgKeys | 2858 | 6 | — | 0080-elements-1.js |
| progRefresh | 2865 | 5 | progLast | 0080-elements-1.js |
| progPaint | 2870 | 37 | — | 0080-elements-1.js |
| stepArrow | 2910 | 1 | — | 0080-elements-1.js |
| setExpr | 2942 | 5 | — | 0080-elements-1.js |
| nfOpts | 2951 | 1 | — | 0080-elements-1.js |
| tgt | 2955 | 1 | — | 0080-elements-1.js |
| boxed | 2955 | 1 | — | 0080-elements-1.js |
| targetChanged | 2958 | 1 | — | 0080-elements-1.js |
| boxSelected | 2960 | 1 | — | 0080-elements-1.js |
| stepOver | 2962 | 1 | — | 0080-elements-1.js |
| insert | 2963 | 34 | — | 0080-elements-1.js |
| naturalKey | 3002 | 17 | — | 0080-elements-1.js |
| naturalMove | 3021 | 11 | — | 0080-elements-1.js |
| mlOn | 3040 | 1 | — | 0080-elements-1.js |
| mlSetup | 3051 | 31 | — | 0080-elements-1.js |
| mlTakeFocus | 3082 | 1 | — | 0080-elements-1.js |
| mlDrawn | 3084 | 1 | — | 0080-elements-1.js |
| mlFromField | 3088 | 22 | — | 0080-elements-1.js |
| mlPlain | 3110 | 5 | — | 0080-elements-1.js |
| mlChanged | 3117 | 9 | — | 0080-elements-1.js |
| mlText | 3126 | 1 | — | 0080-elements-1.js |
| mlKeyboard | 3127 | 2 | — | 0080-elements-1.js |
| mlWords | 3130 | 5 | — | 0080-elements-1.js |
| mlInsert | 3136 | 14 | — | 0080-elements-1.js |
| mlAction | 3151 | 8 | — | 0080-elements-1.js |
| action | 3159 | 87 | — | 0080-elements-1.js |
| toggleKeyboard | 3247 | 13 | kbdMinH, kbdW | 0080-elements-1.js |
| fitText | 3362 | 14 | — | 0080-elements-1.js |
| autosize | 3376 | 19 | — | 0080-elements-1.js |
| wrapScroll | 3398 | 7 | — | 0080-elements-1.js |
| wrapWidth | 3405 | 15 | — | 0080-elements-1.js |
| revealX | 3420 | 15 | — | 0080-elements-1.js |
| fitKeyTabs | 3443 | 20 | — | 0085-key-tabs-fit.js |
| lowScreen | 3478 | 1 | — | 0085-key-tabs-fit.js |
| fitLowKeys | 3479 | 19 | — | 0085-key-tabs-fit.js |
| KM_NAMES | 3515 | 1 | — | 0086-key-modes.js |
| kmParen | 3517 | 6 | — | 0086-key-modes.js |
| KM_KEYS | 3523 | 5 | — | 0086-key-modes.js |
| kmBuild | 3528 | 12 | — | 0086-key-modes.js |
| firstModes | 3549 | 5 | — | 0086-key-modes.js |
| kmTitle | 3562 | 1 | — | 0086-key-modes.js |
| kmChoose | 3563 | 5 | — | 0086-key-modes.js |
| kmSet | 3568 | 4 | — | 0086-key-modes.js |
| kmSync | 3573 | 23 | — | 0086-key-modes.js |
| kmLeave | 3597 | 1 | — | 0086-key-modes.js |
| focusExpr | 3598 | 11 | — | 0090-elements-2.js |
| normalizeJa | 3612 | 10 | — | 0090-elements-2.js |
| normalizeExpr | 3632 | 9 | — | 0090-elements-2.js |
| givenRead | 3648 | 61 | — | 0090-elements-2.js |
| stopped | 3710 | 1 | — | 0090-elements-2.js |
| partOnly | 3712 | 14 | — | 0090-elements-2.js |
| leftOver | 3727 | 4 | — | 0090-elements-2.js |
| normalizeField | 3734 | 7 | — | 0090-elements-2.js |
| draftNow | 3746 | 1 | — | 0090-elements-2.js |
| syncTyping | 3787 | 1 | — | 0090-elements-2.js |
| widthsNow | 3792 | 1 | — | 0090-elements-2.js |
| exprChanged | 3795 | 22 | previewTimer | 0090-elements-2.js |
| withoutOpenTo | 3819 | 1 | — | 0090-elements-2.js |
| asRead | 3820 | 1 | — | 0090-elements-2.js |
| treeProblem | 3828 | 28 | — | 0090-elements-2.js |
| isOpen | 3857 | 1 | — | 0090-elements-2.js |
| updateMathView | 3861 | 32 | — | 0090-elements-2.js |
| sameAsNotation | 3894 | 9 | — | 0090-elements-2.js |
| mathMarks | 3906 | 9 | — | 0090-elements-2.js |
| naturalSource | 3921 | 8 | — | 0090-elements-2.js |
| revealAt | 3929 | 10 | — | 0090-elements-2.js |
| revealIn | 3940 | 5 | — | 0090-elements-2.js |
| inputNotes | 3991 | 72 | — | 0090-elements-2.js |
| withNotes | 4065 | 10 | — | 0090-elements-2.js |
| previewFor | 4077 | 24 | — | 0090-elements-2.js |
| previewAnswer | 4102 | 9 | — | 0090-elements-2.js |
| previewRefs | 4114 | 9 | — | 0090-elements-2.js |
| stopPreview | 4125 | 1 | previewAgain | 0090-elements-2.js |
| runPreview | 4126 | 32 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 4165 | 17 | — | 0090-elements-2.js |
| resultOf | 4184 | 1 | — | 0090-elements-2.js |
| shownText | 4185 | 6 | — | 0090-elements-2.js |
| displayResult | 4191 | 7 | — | 0090-elements-2.js |
| typedAgain | 4202 | 5 | — | 0090-elements-2.js |
| copyResultText | 4207 | 5 | — | 0090-elements-2.js |
| latexOf | 4215 | 31 | — | 0090-elements-2.js |
| unitsTeX | 4249 | 20 | — | 0090-elements-2.js |
| ungroupText | 4271 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 4277 | 4 | — | 0090-elements-2.js |
| resultText | 4281 | 4 | — | 0090-elements-2.js |
| splitMatrices | 4292 | 40 | — | 0090-elements-2.js |
| supText | 4345 | 1 | — | 0090-elements-2.js |
| topApprox | 4347 | 13 | — | 0090-elements-2.js |
| answerWords | 4363 | 6 | — | 0090-elements-2.js |
| LIST_SEP | 4371 | 1 | — | 0090-elements-2.js |
| solved | 4372 | 1 | — | 0090-elements-2.js |
| resultLines | 4381 | 7 | — | 0090-elements-2.js |
| hasUnits | 4389 | 1 | — | 0090-elements-2.js |
| noEndZeros | 4397 | 7 | — | 0090-elements-2.js |
| numberNodes | 4407 | 41 | — | 0090-elements-2.js |
| plainInto | 4449 | 14 | — | 0090-elements-2.js |
| groupText | 4469 | 14 | — | 0090-elements-2.js |
| mathWords | 4487 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 4551 | 8 | — | 0090-elements-2.js |
| mjRedraw | 4582 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 4619 | 13 | — | 0090-elements-2.js |
| showResult | 4633 | 9 | — | 0090-elements-2.js |
| nearFit | 4642 | 12 | — | 0090-elements-2.js |
| showOnly | 4654 | 20 | — | 0090-elements-2.js |
| showReply | 4674 | 1 | — | 0090-elements-2.js |
| fitLines | 4677 | 37 | — | 0090-elements-2.js |
| isMathWord | 4717 | 1 | — | 0090-elements-2.js |
| mathResult | 4720 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4935 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4936 | 6 | — | 0090-elements-2.js |
| argName | 5022 | 8 | — | 0090-elements-2.js |
| argNames | 5030 | 1 | — | 0090-elements-2.js |
| kindText | 5031 | 7 | — | 0090-elements-2.js |
| localMessage | 5040 | 16 | — | 0090-elements-2.js |
| sayable | 5064 | 1 | — | 0090-elements-2.js |
| POLE | 5065 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 5066 | 1 | — | 0090-elements-2.js |
| typedCall | 5068 | 4 | — | 0090-elements-2.js |
| TOO_LARGE | 5072 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 5083 | 1 | — | 0100-giac-1.js |
| casKind | 5087 | 4 | — | 0100-giac-1.js |
| lateReply | 5091 | 1 | — | 0100-giac-1.js |
| casUnsolved | 5093 | 10 | — | 0100-giac-1.js |
| typedDecimal | 5106 | 1 | — | 0100-giac-1.js |
| casApproxOnly | 5107 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 5117 | 7 | — | 0100-giac-1.js |
| casHint | 5125 | 13 | — | 0100-giac-1.js |
| casLoad | 5141 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 5145 | 9 | — | 0100-giac-1.js |
| casFailText | 5156 | 1 | — | 0100-giac-1.js |
| casPlain | 5163 | 1 | — | 0100-giac-1.js |
| casShownPlain | 5164 | 1 | — | 0100-giac-1.js |
| casPlainReply | 5169 | 6 | — | 0100-giac-1.js |
| casChecks | 5178 | 1 | — | 0100-giac-1.js |
| casSame | 5179 | 1 | — | 0100-giac-1.js |
| casClose | 5179 | 1 | — | 0100-giac-1.js |
| casBoolNum | 5180 | 1 | — | 0100-giac-1.js |
| casCheck | 5180 | 1 | — | 0100-giac-1.js |
| casPoleFail | 5187 | 26 | — | 0100-giac-1.js |
| casSidesFail | 5217 | 21 | — | 0100-giac-1.js |
| casAngled | 5243 | 1 | — | 0100-giac-1.js |
| giacPairExact | 5249 | 16 | — | 0100-giac-1.js |
| casSigned | 5268 | 9 | — | 0100-giac-1.js |
| casTry | 5278 | 142 | casUsed | 0100-giac-1.js |
| withGiac | 5426 | 21 | — | 0100-giac-1.js |
| undoneMessage | 5449 | 65 | — | 0100-giac-1.js |
| whyNone | 5515 | 6 | — | 0100-giac-1.js |
| topArgs | 5522 | 10 | — | 0100-giac-1.js |
| orderNote | 5534 | 3 | — | 0100-giac-1.js |
| INFINITE_SUM | 5537 | 1 | — | 0100-giac-1.js |
| engineForm | 5538 | 1 | — | 0100-giac-1.js |
| exactAgain | 5549 | 11 | — | 0100-giac-1.js |
| fixIntegral | 5560 | 32 | — | 0100-giac-1.js |
| QUANTITY | 5598 | 15 | — | 0100-giac-1.js |
| quantityName | 5613 | 1 | — | 0100-giac-1.js |
| dimText | 5615 | 12 | — | 0100-giac-1.js |
| mismatchNote | 5627 | 4 | — | 0100-giac-1.js |
| unitsNamed | 5637 | 11 | — | 0100-giac-1.js |
| targetOf | 5649 | 19 | — | 0100-giac-1.js |
| dimSum | 5669 | 1 | — | 0100-giac-1.js |
| powersOf | 5670 | 1 | — | 0100-giac-1.js |
| sourceOf | 5672 | 17 | — | 0100-giac-1.js |
| KIND_NAME | 5691 | 1 | — | 0100-giac-1.js |
| oneOfKinds | 5692 | 1 | — | 0100-giac-1.js |
| otherKind | 5693 | 1 | — | 0100-giac-1.js |
| nearKind | 5696 | 2 | — | 0100-giac-1.js |
| showUnitLine | 5754 | 25 | — | 0100-giac-1.js |
| showPreview | 5787 | 6 | liveRes | 0100-giac-1.js |
| squashExpr | 5797 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 5798 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 5799 | 39 | — | 0100-giac-1.js |
| inchHint | 5841 | 10 | — | 0100-giac-1.js |
| zeroPowIn | 5855 | 1 | — | 0100-giac-1.js |
| symbolNote | 5858 | 21 | — | 0100-giac-1.js |
| inNote | 5880 | 4 | — | 0100-giac-1.js |
| inchNote | 5884 | 10 | — | 0100-giac-1.js |
| cutMessage | 5895 | 6 | — | 0100-giac-1.js |
| STARTING | 5902 | 1 | — | 0100-giac-1.js |
| fieldEnd | 5917 | 1 | — | 0100-giac-1.js |
| fieldStep | 5918 | 1 | — | 0100-giac-1.js |
| later | 5919 | 1 | — | 0100-giac-1.js |
| waits | 5920 | 1 | — | 0100-giac-1.js |
| commit | 5941 | 17 | committing, stopping | 0100-giac-1.js |
| sayNote | 5960 | 5 | — | 0100-giac-1.js |
| unanswered | 5967 | 7 | — | 0100-giac-1.js |
| exactCame | 5977 | 3 | — | 0100-giac-1.js |
| commitWork | 5980 | 270 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 6265 | 1 | — | 0100-giac-1.js |
| keptStale | 6266 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 6270 | 1 | — | 0100-giac-1.js |
| flashRecorded | 6274 | 8 | flashTimer | 0100-giac-1.js |
| keptShow | 6285 | 11 | — | 0100-giac-1.js |
| keepLine | 6296 | 37 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 6337 | 20 | — | 0100-giac-1.js |
| releaseKept | 6359 | 32 | kept | 0100-giac-1.js |
| keptRoom | 6392 | 1 | — | 0100-giac-1.js |
| keptCut | 6399 | 50 | — | 0100-giac-1.js |
| keptStillNewest | 6450 | 5 | — | 0100-giac-1.js |
| refreshDefined | 6475 | 15 | defCount | 0100-giac-1.js |
| saveArgs | 6508 | 16 | — | 0100-giac-1.js |
| definitionKept | 6526 | 23 | — | 0100-giac-1.js |
| definitionMade | 6549 | 11 | — | 0100-giac-1.js |
| setInput | 6560 | 12 | — | 0100-giac-1.js |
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
| tableIn | 7653 | 18 | — | 0110-giac-2.js |
| splitRow | 7671 | 1 | — | 0110-giac-2.js |
| pasteValue | 7687 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 7695 | 10 | — | 0110-giac-2.js |
| pastedValues | 7706 | 7 | — | 0110-giac-2.js |
| pastedCells | 7714 | 8 | — | 0110-giac-2.js |
| pasteText | 7724 | 6 | — | 0110-giac-2.js |
| clipApi | 7733 | 1 | — | 0110-giac-2.js |
| clipShow | 7736 | 4 | — | 0110-giac-2.js |
| clipLook | 7740 | 8 | — | 0110-giac-2.js |
| clipPaste | 7748 | 11 | — | 0110-giac-2.js |
| pasteChoice | 7761 | 62 | — | 0110-giac-2.js |
| pastedExpr | 7830 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 7839 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 7868 | 27 | — | 0110-giac-2.js |
| parseBlock | 7896 | 14 | — | 0110-giac-2.js |
| matrixPaste | 7910 | 21 | — | 0110-giac-2.js |
| formPaste | 7931 | 28 | — | 0110-giac-2.js |
| splitTop | 7961 | 11 | — | 0110-giac-2.js |
| formFromExpr | 7972 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 8015 | 9 | — | 0110-giac-2.js |
| hasX | 8030 | 1 | — | 0110-giac-2.js |
| r6 | 8031 | 1 | — | 0110-giac-2.js |
| eqVars | 8032 | 4 | — | 0110-giac-2.js |
| formGraphable | 8036 | 19 | — | 0110-giac-2.js |
| resultNumbers | 8056 | 12 | — | 0110-giac-2.js |
| around | 8068 | 1 | — | 0110-giac-2.js |
| pairText | 8070 | 1 | — | 0110-giac-2.js |
| formGraph | 8071 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 8155 | 11 | — | 0120-giac-3.js |
| plotSystem | 8167 | 15 | — | 0120-giac-3.js |
| matrixRows | 8193 | 15 | — | 0120-giac-3.js |
| graphRoute | 8208 | 39 | — | 0120-giac-3.js |
| graphOf | 8247 | 23 | — | 0120-giac-3.js |
| graphLabel | 8271 | 2 | — | 0120-giac-3.js |
| plottable | 8278 | 3 | — | 0120-giac-3.js |
| updateNextBox | 8287 | 1 | — | 0120-giac-3.js |
| beforeClose | 8289 | 4 | — | 0120-giac-3.js |
| selectBox | 8295 | 17 | — | 0120-giac-3.js |
| firstPart | 8314 | 1 | — | 0120-giac-3.js |
| referenceParts | 8328 | 1 | — | 0120-giac-3.js |
| referenceText | 8329 | 1 | — | 0120-giac-3.js |
| replaceRefs | 8330 | 1 | — | 0120-giac-3.js |
| lineRefs | 8332 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 8333 | 20 | — | 0120-giac-3.js |
| bareOfRefs | 8360 | 1 | — | 0120-giac-3.js |
| resolveRefs | 8382 | 1 | — | 0120-giac-3.js |
| asValue | 8385 | 1 | — | 0120-giac-3.js |
| refsPut | 8387 | 23 | — | 0120-giac-3.js |
| putAns | 8416 | 8 | — | 0120-giac-3.js |
| ansPutIn | 8427 | 1 | — | 0120-giac-3.js |
| isOwnName | 8438 | 1 | — | 0120-giac-3.js |
| ansApart | 8439 | 1 | — | 0120-giac-3.js |
| ansFixed | 8440 | 12 | — | 0120-giac-3.js |
| ansNot | 8452 | 4 | — | 0120-giac-3.js |
| expandHistRefs | 8466 | 1 | — | 0120-giac-3.js |
| hasConstant | 8499 | 4 | — | 0120-giac-3.js |
| rowValue | 8504 | 9 | — | 0120-giac-3.js |
| wrapValue | 8518 | 1 | — | 0120-giac-3.js |
| shownRoundNote | 8521 | 7 | — | 0120-giac-3.js |
| roundHowText | 8529 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 8535 | 1 | — | 0120-giac-3.js |
| approxDecimal | 8541 | 1 | — | 0120-giac-3.js |
| sureZeros | 8546 | 6 | — | 0120-giac-3.js |
| endsOf | 8553 | 4 | — | 0120-giac-3.js |
| endsOfEach | 8557 | 1 | — | 0120-giac-3.js |
| farFrom | 8559 | 8 | — | 0120-giac-3.js |
| halfUlp | 8568 | 1 | — | 0120-giac-3.js |
| keptValue | 8576 | 11 | — | 0120-giac-3.js |
| applyUnc | 8589 | 1 | — | 0120-giac-3.js |
| settlePM | 8594 | 1 | — | 0120-giac-3.js |
| settleUnc | 8599 | 24 | — | 0120-giac-3.js |
| pmRight | 8640 | 1 | — | 0120-giac-3.js |
| lossKind | 8641 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 8656 | 1 | — | 0120-giac-3.js |
| lossFound | 8660 | 18 | — | 0120-giac-3.js |
| settleLoss | 8680 | 35 | — | 0120-giac-3.js |
| lossPreview | 8717 | 6 | — | 0120-giac-3.js |
| decParts | 8725 | 1 | — | 0120-giac-3.js |
| sigDigits | 8727 | 1 | — | 0120-giac-3.js |
| roundSig | 8729 | 1 | — | 0120-giac-3.js |
| decAgree | 8731 | 1 | — | 0120-giac-3.js |
| curPrecision | 8733 | 1 | — | 0120-giac-3.js |
| ansPrecision | 8737 | 1 | — | 0120-giac-3.js |
| ansBack | 8753 | 9 | ansLater | 0120-giac-3.js |
| isSure | 8770 | 1 | — | 0120-giac-3.js |
| bigGet | 8776 | 1 | — | 0120-giac-3.js |
| forgetWorked | 8779 | 1 | — | 0120-giac-3.js |
| bigTried | 8780 | 1 | — | 0120-giac-3.js |
| hpGet | 8781 | 1 | — | 0120-giac-3.js |
| selUnc | 8785 | 5 | — | 0120-giac-3.js |
| lineUsable | 8791 | 1 | — | 0120-giac-3.js |
| refApprox | 8793 | 7 | — | 0120-giac-3.js |
| refineRefs | 8804 | 36 | — | 0120-giac-3.js |
| askExact | 8850 | 8 | — | 0120-giac-3.js |
| askValue | 8858 | 14 | — | 0120-giac-3.js |
| sameAsShown | 8874 | 23 | — | 0120-giac-3.js |
| knowSure | 8899 | 26 | — | 0120-giac-3.js |
| sureRefs | 8926 | 6 | — | 0120-giac-3.js |
| lineAgain | 8937 | 1 | — | 0120-giac-3.js |
| ungrouped | 8938 | 1 | — | 0120-giac-3.js |
| bigExact | 8939 | 28 | — | 0120-giac-3.js |
| endsWithValue | 8980 | 11 | — | 0120-giac-3.js |
| startsWithValue | 8992 | 6 | — | 0120-giac-3.js |
| isFunctionName | 8998 | 4 | — | 0120-giac-3.js |
| insertResult | 9003 | 36 | tapRef | 0120-giac-3.js |
| addTapMark | 9041 | 9 | — | 0120-giac-3.js |
| dropTapMark | 9050 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 9052 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 9058 | 1 | — | 0120-giac-3.js |
| paintTapMark | 9059 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 9067 | 1 | — | 0120-giac-3.js |
| renderHistory | 9075 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 9114 | 6 | — | 0120-giac-3.js |
| drawOlder | 9120 | 17 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 9138 | 1 | — | 0120-giac-3.js |
| prettyExpr | 9142 | 12 | — | 0120-giac-3.js |
| historyItem | 9155 | 61 | — | 0120-giac-3.js |
| fitResultBox | 9218 | 21 | — | 0120-giac-3.js |
| fitMatrices | 9244 | 16 | — | 0120-giac-3.js |
| oneItems | 9267 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 9268 | 1 | — | 0120-giac-3.js |
| oneLineMay | 9269 | 11 | — | 0120-giac-3.js |
| oneLines | 9280 | 14 | — | 0120-giac-3.js |
| edgeFade | 9296 | 6 | — | 0120-giac-3.js |
| fadeSel | 9306 | 1 | — | 0120-giac-3.js |
| fadesIn | 9307 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 9320 | 9 | — | 0120-giac-3.js |
| bindLongPress | 9333 | 27 | — | 0120-giac-3.js |
| placeNumbers | 9364 | 46 | numQ | 0120-giac-3.js |
| lineFsMax | 9416 | 1 | — | 0120-giac-3.js |
| lineFsApply | 9417 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 9425 | 34 | sheetResolve | 0120-giac-3.js |
| menuName | 9460 | 1 | — | 0120-giac-3.js |
| historyMenu | 9461 | 93 | — | 0120-giac-3.js |
| functionOfX | 9556 | 8 | — | 0120-giac-3.js |
| outerParens | 9565 | 5 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 9580 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 9639 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 9649 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 9661 | 15 | — | 0130-next-steps-and-details-1.js |
| runStep | 9676 | 5 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 9681 | 12 | — | 0130-next-steps-and-details-1.js |
| formSays | 9694 | 1 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 9696 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 9709 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 9712 | 14 | — | 0130-next-steps-and-details-1.js |
| vtDec | 9733 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 9739 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 9740 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 9747 | 26 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 9777 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 9778 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 9782 | 18 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 9800 | 109 | — | 0130-next-steps-and-details-1.js |
| detailRows | 9918 | 41 | — | 0130-next-steps-and-details-1.js |
| openWhole | 9966 | 189 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 10155 | 61 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 10217 | 34 | — | 0130-next-steps-and-details-1.js |
| unitRows | 10252 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 10273 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 11387 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 11401 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 11404 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 11410 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 11411 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 11428 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 11432 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 11433 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 11445 | 8 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 11455 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 11517 | 38 | — | 0140-next-steps-and-details-2.js |
| openSteps | 11557 | 132 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 11690 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 11727 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 11734 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 11735 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 11747 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 11748 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 11749 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 11750 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 11756 | 27 | histEdit | 0150-a-line-of-the.js |
| markEditing | 11783 | 1 | — | 0150-a-line-of-the.js |
| toolLinePassed | 11795 | 7 | — | 0150-a-line-of-the.js |
| addToolLine | 11802 | 16 | histPinned | 0150-a-line-of-the.js |
| syncLiveRow | 11818 | 47 | — | 0150-a-line-of-the.js |
| liveCell | 11872 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 11914 | 7 | — | 0150-a-line-of-the.js |
| caretX | 11923 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 11932 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 11941 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 11951 | 14 | — | 0150-a-line-of-the.js |
| caretKept | 11967 | 7 | — | 0150-a-line-of-the.js |
| caretDown | 11975 | 5 | — | 0150-a-line-of-the.js |
| revealCaret | 11981 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 11997 | 1 | — | 0150-a-line-of-the.js |
| endHistEdit | 12001 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 12013 | 1 | — | 0150-a-line-of-the.js |
| escRe | 12014 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 12016 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 12019 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 12025 | 9 | — | 0150-a-line-of-the.js |
| mayHide | 12038 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 12039 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 12041 | 6 | — | 0150-a-line-of-the.js |
| noAnsYet | 12048 | 4 | — | 0150-a-line-of-the.js |
| ansGone | 12069 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 12080 | 1 | — | 0150-a-line-of-the.js |
| editRefs | 12091 | 17 | — | 0150-a-line-of-the.js |
| ownAns | 12112 | 9 | — | 0150-a-line-of-the.js |
| heldFor | 12122 | 6 | — | 0150-a-line-of-the.js |
| memValue | 12132 | 6 | — | 0150-a-line-of-the.js |
| memPut | 12139 | 1 | — | 0150-a-line-of-the.js |
| snapEntry | 12147 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 12148 | 1 | — | 0150-a-line-of-the.js |
| usedBelow | 12197 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 12201 | 10 | — | 0150-a-line-of-the.js |
| recalcNamed | 12211 | 44 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 12260 | 14 | — | 0150-a-line-of-the.js |
| defAbove | 12278 | 1 | — | 0150-a-line-of-the.js |
| usedNames | 12279 | 1 | — | 0150-a-line-of-the.js |
| namesOf | 12280 | 1 | — | 0150-a-line-of-the.js |
| isFunction | 12281 | 1 | — | 0150-a-line-of-the.js |
| usedInDef | 12284 | 4 | — | 0150-a-line-of-the.js |
| namesAt | 12289 | 6 | — | 0150-a-line-of-the.js |
| namesPast | 12296 | 1 | — | 0150-a-line-of-the.js |
| giveLine | 12299 | 13 | — | 0150-a-line-of-the.js |
| giveNames | 12312 | 1 | — | 0150-a-line-of-the.js |
| namesBack | 12314 | 7 | — | 0150-a-line-of-the.js |
| editDependents | 12325 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 12333 | 25 | — | 0150-a-line-of-the.js |
| isAnsNow | 12361 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 12363 | 14 | — | 0150-a-line-of-the.js |
| redrawEntries | 12377 | 12 | — | 0150-a-line-of-the.js |
| revealHistLine | 12393 | 32 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 12426 | 11 | — | 0150-a-line-of-the.js |
| madeOf | 12440 | 6 | — | 0150-a-line-of-the.js |
| oneNumber | 12447 | 1 | — | 0150-a-line-of-the.js |
| readingNote | 12448 | 7 | — | 0150-a-line-of-the.js |
| heldHistEdit | 12460 | 5 | — | 0150-a-line-of-the.js |
| applyHistEdit | 12465 | 161 | histEdit | 0150-a-line-of-the.js |
| tapButton | 12627 | 6 | — | 0150-a-line-of-the.js |
| sheet | 12637 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 12655 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 12664 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 12685 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 12691 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 12712 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 12718 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 12728 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 12743 | 25 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 12776 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 12781 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 12820 | 12 | — | 0150-a-line-of-the.js |
| sheetName | 12848 | 4 | — | 0150-a-line-of-the.js |
| layers | 12852 | 17 | — | 0150-a-line-of-the.js |
| panel | 12871 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 12916 | 72 | — | 0150-a-line-of-the.js |
| fitTitle | 12991 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 13022 | 13 | — | 0150-a-line-of-the.js |
| recalcWithDigits | 13039 | 50 | — | 0150-a-line-of-the.js |
| openRates | 13090 | 27 | ratesTime | 0150-a-line-of-the.js |
| promptSheet | 13120 | 20 | sheetResolve | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 13147 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 13152 | 14 | — | 0160-examples.js |
| runStarter | 13166 | 6 | nextOpts | 0160-examples.js |
| inRadians | 13176 | 1 | — | 0160-examples.js |
| useExample | 13318 | 4 | — | 0160-examples.js |
| openExamples | 13322 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 13358 | 8 | — | 0170-catalogs.js |
| readCatalog | 13373 | 33 | — | 0170-catalogs.js |
| addPrefixed | 13439 | 8 | — | 0170-catalogs.js |
| addCurrencies | 13447 | 7 | — | 0170-catalogs.js |
| catName | 13495 | 1 | — | 0170-catalogs.js |
| openCatalog | 13665 | 67 | — | 0170-catalogs.js |
| localName | 13737 | 8 | — | 0170-catalogs.js |
| catalogRow | 13745 | 39 | — | 0170-catalogs.js |
| syntaxArgs | 13785 | 6 | — | 0170-catalogs.js |
| argSep | 13793 | 1 | — | 0170-catalogs.js |
| syntaxText | 13794 | 9 | — | 0170-catalogs.js |
| functionTemplate | 13805 | 4 | — | 0170-catalogs.js |
| useItem | 13809 | 5 | — | 0170-catalogs.js |
| unitText | 13852 | 5 | — | 0170-catalogs.js |
| loadSugData | 13857 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 13864 | 26 | sugData | 0170-catalogs.js |
| sugContext | 13892 | 16 | — | 0170-catalogs.js |
| lookupUnit | 13908 | 15 | — | 0170-catalogs.js |
| unitsIn | 13925 | 14 | — | 0170-catalogs.js |
| unitNote | 13939 | 1 | — | 0170-catalogs.js |
| conversionChips | 13979 | 13 | — | 0170-catalogs.js |
| nameChips | 13994 | 40 | — | 0170-catalogs.js |
| unitCategory | 14035 | 4 | — | 0170-catalogs.js |
| showSuggest | 14039 | 11 | — | 0170-catalogs.js |
| applySuggest | 14051 | 21 | — | 0170-catalogs.js |
| ARG_WORDS | 14077 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 14119 | 62 | — | 0170-catalogs.js |
| argContext | 14187 | 18 | — | 0170-catalogs.js |
| updateArgHint | 14205 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 14242 | 16 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 14274 | 1 | — | 0180-plot.js |
| topParts | 14276 | 12 | — | 0180-plot.js |
| topEquals | 14289 | 9 | — | 0180-plot.js |
| polarText | 14299 | 1 | — | 0180-plot.js |
| lineItems | 14301 | 28 | — | 0180-plot.js |
| equal2dKey | 14333 | 1 | — | 0180-plot.js |
| equal2dFor | 14334 | 9 | — | 0180-plot.js |
| plotItems | 14343 | 7 | — | 0180-plot.js |
| itemDefines | 14353 | 1 | — | 0180-plot.js |
| boxKind | 14368 | 1 | — | 0180-plot.js |
| tRange | 14370 | 1 | — | 0180-plot.js |
| sampleCurve | 14372 | 28 | — | 0180-plot.js |
| marchCells | 14402 | 48 | — | 0180-plot.js |
| gridAxis | 14450 | 1 | — | 0180-plot.js |
| computeImplicit | 14452 | 50 | — | 0180-plot.js |
| implicitWindow | 14503 | 8 | — | 0180-plot.js |
| shownExpr | 14514 | 1 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 14526 | 1 | — | 0190-sliders.js |
| fkLetters | 14529 | 4 | — | 0190-sliders.js |
| sliderLetters | 14533 | 10 | — | 0190-sliders.js |
| withSliders | 14544 | 4 | — | 0190-sliders.js |
| sliderOf | 14551 | 9 | — | 0190-sliders.js |
| sliderSet | 14560 | 5 | — | 0190-sliders.js |
| sliderValues | 14565 | 5 | — | 0190-sliders.js |
| sliderShown | 14570 | 1 | — | 0190-sliders.js |
| sliderBox | 14573 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 14701 | 22 | — | 0190-sliders.js |
| sliderGif | 14725 | 39 | — | 0190-sliders.js |
| frameWithBand | 14765 | 12 | — | 0190-sliders.js |
| closedCurve | 14779 | 6 | — | 0190-sliders.js |
| selfCrossings | 14791 | 35 | — | 0190-sliders.js |
| crossesItself | 14826 | 40 | — | 0190-sliders.js |
| polarCover | 14875 | 42 | — | 0190-sliders.js |
| overlapShare | 14917 | 38 | — | 0190-sliders.js |
| polarAreaParts | 14957 | 31 | — | 0190-sliders.js |
| curvesBoxOf | 14988 | 1 | — | 0190-sliders.js |
| curveValue | 14989 | 21 | — | 0190-sliders.js |
| curveToolsChanged | 15010 | 23 | — | 0190-sliders.js |
| computeCurves | 15033 | 12 | — | 0190-sliders.js |
| curvesBox | 15046 | 8 | — | 0190-sliders.js |
| drawCurves | 15054 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 15074 | 10 | — | 0190-sliders.js |
| openPlot | 15084 | 213 | — | 0190-sliders.js |
| openPlotWith | 15305 | 30 | — | 0190-sliders.js |
| askEngine | 15340 | 4 | — | 0190-sliders.js |
| askNumber | 15349 | 4 | — | 0190-sliders.js |
| askText | 15355 | 1 | — | 0190-sliders.js |
| withoutC | 15359 | 8 | — | 0190-sliders.js |
| applyPending | 15368 | 45 | — | 0190-sliders.js |
| compute | 15413 | 98 | — | 0190-sliders.js |
| autoView | 15511 | 50 | — | 0190-sliders.js |
| ctlRoom | 15562 | 4 | — | 0190-sliders.js |
| withoutRoom | 15567 | 5 | — | 0190-sliders.js |
| gifRoom | 15573 | 5 | — | 0190-sliders.js |
| niceStep | 15578 | 6 | — | 0190-sliders.js |
| fmt | 15585 | 7 | — | 0190-sliders.js |
| gridValues | 15594 | 8 | — | 0190-sliders.js |
| viewOk | 15603 | 4 | — | 0190-sliders.js |
| draw | 15607 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 15718 | 27 | — | 0190-sliders.js |
| shortValue | 15747 | 10 | — | 0190-sliders.js |
| zoom | 15757 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 15788 | 134 | — | 0190-sliders.js |
| showPoint | 15922 | 22 | — | 0190-sliders.js |
| setItems | 15945 | 29 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 15977 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 16025 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 16026 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 16031 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 16050 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 16054 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 16055 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 16070 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 16099 | 10 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 16113 | 21 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 16138 | 52 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 16200 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 16205 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 16206 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 16208 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 16212 | 10 | — | 0210-integrals-for-lengths-areas.js |
| arcText | 16224 | 13 | — | 0210-integrals-for-lengths-areas.js |
| symText | 16238 | 5 | — | 0210-integrals-for-lengths-areas.js |
| surfaceText | 16244 | 4 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 16253 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 16279 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 16297 | 22 | — | 0210-integrals-for-lengths-areas.js |
| halved | 16321 | 10 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 16333 | 8 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 16342 | 1 | — | 0210-integrals-for-lengths-areas.js |
| nothing | 16345 | 1 | — | 0210-integrals-for-lengths-areas.js |
| trusted | 16347 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 16355 | 14 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 16375 | 22 | — | 0210-integrals-for-lengths-areas.js |
| simpsonTurn | 16398 | 8 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 16406 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 16408 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 16422 | 26 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 16448 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 16450 | 5 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 16456 | 15 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 16478 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 16480 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 16500 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 16523 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 16529 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 16536 | 19 | — | 0220-only-where-the-functions.js |
| realIntervals | 16558 | 30 | — | 0220-only-where-the-functions.js |
| fineSamples | 16589 | 4 | — | 0220-only-where-the-functions.js |
| endSamples | 16595 | 6 | — | 0220-only-where-the-functions.js |
| breakIn | 16605 | 31 | — | 0220-only-where-the-functions.js |
| breaksOf | 16637 | 19 | — | 0220-only-where-the-functions.js |
| valuesAt | 16657 | 1 | — | 0220-only-where-the-functions.js |
| smoothAt | 16659 | 9 | — | 0220-only-where-the-functions.js |
| cornerIn | 16669 | 16 | — | 0220-only-where-the-functions.js |
| topIn | 16687 | 7 | — | 0220-only-where-the-functions.js |
| partsAt | 16695 | 5 | — | 0220-only-where-the-functions.js |
| zerosTouched | 16702 | 14 | — | 0220-only-where-the-functions.js |
| intersectParts | 16719 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 16731 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 16744 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 16746 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 16751 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 16757 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 16758 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 16760 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 16761 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 16768 | 8 | — | 0220-only-where-the-functions.js |
| curveRange | 16778 | 6 | — | 0220-only-where-the-functions.js |
| curveOwn | 16786 | 51 | — | 0220-only-where-the-functions.js |
| cuspsOf | 16838 | 19 | — | 0220-only-where-the-functions.js |
| arcByValues | 16859 | 4 | — | 0220-only-where-the-functions.js |
| roughly | 16864 | 7 | — | 0220-only-where-the-functions.js |
| integralInPieces | 16872 | 12 | — | 0220-only-where-the-functions.js |
| curveLength | 16887 | 29 | — | 0220-only-where-the-functions.js |
| computeLength | 16919 | 63 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 16988 | 65 | — | 0230-area.js |
| syncAreaBox | 17054 | 8 | — | 0230-area.js |
| setAreaOpen | 17064 | 11 | — | 0230-area.js |
| revToggled | 17077 | 11 | — | 0230-area.js |
| revFailed | 17096 | 6 | — | 0230-area.js |
| revLit | 17102 | 1 | — | 0230-area.js |
| revTo3d | 17103 | 25 | — | 0230-area.js |
| revHint | 17130 | 13 | — | 0230-area.js |
| revReady | 17145 | 7 | — | 0230-area.js |
| buildShapes | 17156 | 27 | — | 0230-area.js |
| buildShapes2d | 17183 | 1 | — | 0230-area.js |
| drawShape2d | 17186 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 17198 | 23 | — | 0230-area.js |
| areaG | 17221 | 1 | — | 0230-area.js |
| areaTyped | 17225 | 1 | — | 0230-area.js |
| areaPairChanged | 17226 | 69 | — | 0230-area.js |
| areaEdgeMoved | 17298 | 16 | — | 0230-area.js |
| findCrossings | 17318 | 44 | — | 0230-area.js |
| crossingsOver | 17365 | 12 | — | 0230-area.js |
| short | 17378 | 1 | — | 0230-area.js |
| splitRoots | 17380 | 8 | — | 0230-area.js |
| computeArea | 17391 | 12 | — | 0230-area.js |
| areaNotDrawn | 17404 | 10 | — | 0230-area.js |
| areaKey | 17415 | 4 | — | 0230-area.js |
| showAreaMode | 17419 | 7 | — | 0230-area.js |
| setAreaMode | 17426 | 11 | — | 0230-area.js |
| revealArea | 17438 | 9 | — | 0230-area.js |
| computeAreaOnly | 17448 | 95 | — | 0230-area.js |
| seriesY | 17545 | 11 | — | 0230-area.js |
| drawArea | 17556 | 88 | — | 0230-area.js |
| fmtK | 17645 | 5 | — | 0230-area.js |
| revState | 17651 | 4 | — | 0230-area.js |
| revUndoable | 17655 | 12 | — | 0230-area.js |
| revRestore | 17667 | 7 | — | 0230-area.js |
| revOpen | 17675 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 17694 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 17695 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 17697 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 17702 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 17714 | 1 | — | 0240-solids-of-revolution.js |
| revInside | 17717 | 11 | — | 0240-solids-of-revolution.js |
| revSolve | 17730 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 17745 | 48 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 17794 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 17801 | 5 | — | 0240-solids-of-revolution.js |
| poleEndless | 17808 | 8 | — | 0240-solids-of-revolution.js |
| revIntegral | 17819 | 21 | — | 0240-solids-of-revolution.js |
| areaByPieces | 17842 | 20 | — | 0240-solids-of-revolution.js |
| areaAgrees | 17863 | 12 | — | 0240-solids-of-revolution.js |
| revConst | 17877 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 17887 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 17891 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 17946 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 17948 | 145 | — | 0240-solids-of-revolution.js |
| revSymmetric | 18094 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 18121 | 88 | — | 0240-solids-of-revolution.js |
| buildRevolution | 18212 | 143 | — | 0240-solids-of-revolution.js |
| revPappus | 18358 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 18390 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 18403 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 18419 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 18420 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 18422 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 18434 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 18447 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 18454 | 4 | — | 0240-solids-of-revolution.js |
| radText | 18458 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 18469 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 18675 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 18692 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 18858 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 18876 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 18879 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 18903 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 18923 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 18930 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 18955 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 18968 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 19034 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 19147 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 19182 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 19195 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 19225 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 19247 | 1 | — | 0260-volume.js |
| shapeTo3d | 19249 | 7 | — | 0260-volume.js |
| buildVolume3d | 19256 | 146 | — | 0260-volume.js |
| volumeAuto | 19404 | 10 | — | 0260-volume.js |
| volumeAndSurface | 19416 | 7 | — | 0260-volume.js |
| drawSphere | 19425 | 26 | — | 0260-volume.js |
| clearVolume | 19452 | 8 | — | 0260-volume.js |
| setVolumeShade | 19462 | 15 | — | 0260-volume.js |
| solidNow | 19485 | 7 | — | 0260-volume.js |
| showSolidValues | 19492 | 17 | — | 0260-volume.js |
| solidRefresh | 19510 | 4 | — | 0260-volume.js |
| closeVolumeBox | 19515 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 19522 | 30 | — | 0260-volume.js |
| volumeSetup | 19553 | 10 | — | 0260-volume.js |
| realRegion | 19573 | 10 | — | 0260-volume.js |
| findRealRegion | 19583 | 58 | — | 0260-volume.js |
| signChanges | 19642 | 9 | — | 0260-volume.js |
| polar | 19651 | 1 | — | 0260-volume.js |
| regionExpr | 19654 | 6 | — | 0260-volume.js |
| regionNumeric | 19662 | 10 | — | 0260-volume.js |
| regionDigits | 19673 | 1 | — | 0260-volume.js |
| regionExact | 19679 | 1 | — | 0260-volume.js |
| regionIntegral | 19682 | 8 | — | 0260-volume.js |
| aboutValue | 19691 | 1 | — | 0260-volume.js |
| computeVolume | 19694 | 32 | — | 0260-volume.js |
| encOffer | 19729 | 9 | — | 0260-volume.js |
| computeSurface | 19740 | 71 | — | 0260-volume.js |
| encD | 19834 | 1 | — | 0260-volume.js |
| encGrid | 19836 | 5 | — | 0260-volume.js |
| encParts | 19842 | 22 | — | 0260-volume.js |
| encEdge | 19866 | 14 | — | 0260-volume.js |
| nearSimples | 19881 | 12 | — | 0260-volume.js |
| nearSimple | 19893 | 1 | — | 0260-volume.js |
| shiftSq | 19895 | 1 | — | 0260-volume.js |
| encValues | 19897 | 1 | — | 0260-volume.js |
| encRound | 19899 | 39 | — | 0260-volume.js |
| encRect | 19940 | 33 | — | 0260-volume.js |
| encSum | 19975 | 28 | — | 0260-volume.js |
| encNumeric | 20005 | 6 | — | 0260-volume.js |
| encText | 20012 | 12 | — | 0260-volume.js |
| encExpr | 20026 | 13 | — | 0260-volume.js |
| encIntegral | 20041 | 20 | — | 0260-volume.js |
| encRegion | 20064 | 34 | — | 0260-volume.js |
| computeEnclosed | 20099 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 20189 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 20190 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 20203 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 20215 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 20236 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 20238 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 20338 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 20411 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 20428 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 20428 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 20430 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 20438 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 20453 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 20461 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 20467 | 33 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 20502 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 20512 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 20524 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 20608 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 20614 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 20623 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 20702 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 20704 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 20713 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 20738 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 20769 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 20835 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 20855 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 20868 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 20879 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 20880 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 20886 | 1 | — | 0280-samples-for-the-graphs.js |
| lifeNum | 20944 | 1 | — | 0280-samples-for-the-graphs.js |
| bigCash | 20945 | 1 | — | 0280-samples-for-the-graphs.js |
| smallCash | 20945 | 1 | — | 0280-samples-for-the-graphs.js |
| saved | 20946 | 1 | — | 0280-samples-for-the-graphs.js |
| monthly | 20947 | 1 | — | 0280-samples-for-the-graphs.js |
| braked | 20948 | 1 | — | 0280-samples-for-the-graphs.js |
| dayHours | 20949 | 1 | — | 0280-samples-for-the-graphs.js |
| graphCards | 20986 | 13 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 21000 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 21001 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 21007 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 21031 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 21040 | 22 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 21075 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 21082 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 21085 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 21092 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 21110 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 21117 | 18 | — | 0290-3d-plot-1.js |
| keptLines | 21145 | 6 | — | 0290-3d-plot-1.js |
| hexRgb | 21151 | 1 | — | 0290-3d-plot-1.js |
| build3d | 21152 | 189 | — | 0290-3d-plot-1.js |
| zRange3d | 21342 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 21355 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 21405 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 21413 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 21429 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 21463 | 16 | — | 0290-3d-plot-1.js |
| realHost | 21481 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 21482 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 21489 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 21495 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 21507 | 5 | — | 0290-3d-plot-1.js |
| openReal | 21512 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 21527 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 21546 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 21567 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 21617 | 10 | — | 0290-3d-plot-1.js |
| labText | 21628 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 21631 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 21632 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 21643 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 21658 | 4 | — | 0290-3d-plot-1.js |
| startFill | 21663 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 21682 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 21697 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 21726 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 21728 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 21730 | 1 | — | 0290-3d-plot-1.js |
| digits | 21732 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 21742 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 21746 | 5 | — | 0290-3d-plot-1.js |
| digRound | 21753 | 29 | — | 0290-3d-plot-1.js |
| digText | 21783 | 8 | — | 0290-3d-plot-1.js |
| digPic | 21792 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 21794 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 21796 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 21800 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 21812 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 21892 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 21901 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 21917 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 21924 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 22097 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 22124 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 22153 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 22174 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 22186 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 22199 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 22212 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 22270 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 22273 | 12 | — | 0290-3d-plot-1.js |
| specRims | 22302 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 22380 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 22411 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 22452 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 22497 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 22504 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 22510 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 22519 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 22524 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 22530 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 22531 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 22532 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 22536 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 22537 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 22538 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 22546 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 22598 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 22622 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 22679 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 22709 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 22742 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 22766 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 22773 | 58 | — | 0300-3d-plot-2.js |
| smoothStep | 22832 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 22839 | 177 | — | 0300-3d-plot-2.js |
| matLook | 23050 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 23069 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 23112 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 23115 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 23116 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 23118 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 23122 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 23128 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 23243 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 23292 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 23312 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 23447 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 23460 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 23517 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 23638 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 23803 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 23846 | 196 | EXPT | 0310-3d-plot-3.js |
| startGrow | 24047 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 24068 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 24070 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 24081 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 24100 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 24131 | 1 | — | 0310-3d-plot-3.js |
| pp | 24133 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 24136 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 24143 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 24153 | 5 | — | 0310-3d-plot-3.js |
| earClip | 24160 | 32 | — | 0310-3d-plot-3.js |
| revolve | 24198 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 24238 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 24246 | 5 | — | 0310-3d-plot-3.js |
| extrude | 24253 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 24283 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 24285 | 5 | — | 0310-3d-plot-3.js |
| headPts | 24292 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 24309 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 24323 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 24398 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 24513 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 24583 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 24612 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 24665 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 24690 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 24749 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 24761 | 251 | — | 0310-3d-plot-3.js |
| modelData | 25013 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 25017 | 786 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 25804 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 25817 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 25838 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 25869 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 26089 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 26090 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 26092 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 26101 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 26102 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 26104 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 26107 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 26108 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 26114 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 26125 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 26126 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 26139 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 26172 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 26186 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 26206 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 26229 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 26253 | 17 | — | 0330-shapes-area-length-volume.js |
| carlsonG | 26273 | 16 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 26290 | 4 | — | 0330-shapes-area-length-volume.js |
| geoNumber | 26295 | 4 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 26301 | 12 | — | 0330-shapes-area-length-volume.js |
| ellipsePerimeterNum | 26315 | 1 | — | 0330-shapes-area-length-volume.js |
| thinEllipse | 26316 | 10 | — | 0330-shapes-area-length-volume.js |
| tankTop | 26333 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 26359 | 11 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 26373 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 26397 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 26410 | 24 | — | 0330-shapes-area-length-volume.js |
| openShapes | 26437 | 534 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 26981 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 26987 | 1 | — | 0340-solid-from-a-profile.js |
| pfRises | 26991 | 1 | — | 0340-solid-from-a-profile.js |
| pfDec | 26992 | 1 | — | 0340-solid-from-a-profile.js |
| pfFrom | 26993 | 5 | — | 0340-solid-from-a-profile.js |
| pfPoints | 26999 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 27018 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 27076 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 27080 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 27086 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 27094 | 13 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 27107 | 202 | — | 0340-solid-from-a-profile.js |
| openStlSheet | 27312 | 50 | sheetResolve | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 27369 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 27372 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 27375 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 27376 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 27377 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 27403 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 27410 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 27422 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 27431 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 27451 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 27474 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 27480 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 27484 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 27503 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 27541 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 27585 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 27619 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 27621 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 27622 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 27628 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 27630 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 27642 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 27655 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 27667 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 27678 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 27697 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 27710 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 27732 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 27739 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 27751 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 27756 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 27801 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 27829 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 27844 | 35 | — | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 27892 | 247 | — | 0370-volume-from-measured-values.js |
| showSphere | 28140 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 28165 | 14 | — | 0380-user-definitions.js |
| noteNames | 28180 | 10 | — | 0380-user-definitions.js |
| saveDefinition | 28199 | 8 | — | 0380-user-definitions.js |
| noArgument | 28208 | 1 | — | 0380-user-definitions.js |
| savedForm | 28210 | 5 | — | 0380-user-definitions.js |
| defineAgain | 28215 | 30 | — | 0380-user-definitions.js |
| renameDef | 28249 | 9 | — | 0380-user-definitions.js |
| keepSaved | 28260 | 5 | — | 0380-user-definitions.js |
| defsNow | 28305 | 4 | — | 0380-user-definitions.js |
| definitionBack | 28311 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 28327 | 1 | — | 0380-user-definitions.js |
| openDefs | 28328 | 154 | — | 0380-user-definitions.js |
| updateVarsBtn | 28483 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 28491 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 28510 | 9 | — | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 28538 | 1 | — | 0400-history-search-selection.js |
| foundLines | 28548 | 1 | — | 0400-history-search-selection.js |
| selectFound | 28549 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 28558 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 28569 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 28579 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 28623 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 28644 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 28656 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 28669 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 28682 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 28683 | 28 | — | 0400-history-search-selection.js |
| selKey | 28716 | 1 | — | 0400-history-search-selection.js |
| selJudge | 28717 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 28741 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 28766 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 28774 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 28803 | 6 | — | 0400-history-search-selection.js |
| sameUnit | 28810 | 12 | — | 0400-history-search-selection.js |
| numbersOf | 28824 | 15 | — | 0400-history-search-selection.js |
| selMore | 28839 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 28912 | 5 | — | 0400-history-search-selection.js |
| copySelected | 28917 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 28929 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 28930 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 28946 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 28955 | 24 | — | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 28985 | 12 | — | 0410-memory-keys.js |
| memDecimal | 28999 | 7 | — | 0410-memory-keys.js |
| showMemory | 29006 | 12 | — | 0410-memory-keys.js |
| memOp | 29024 | 19 | memory | 0410-memory-keys.js |
| unitNow | 29044 | 1 | — | 0410-memory-keys.js |
| memRecall | 29053 | 3 | — | 0410-memory-keys.js |
| memAdd | 29058 | 28 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS_231 | 29128 | 15 | — | 0420-what-is-new.js |
| NEWS_23 | 29143 | 17 | — | 0420-what-is-new.js |
| NEWS_221 | 29160 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 29165 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 29182 | 9 | — | 0420-what-is-new.js |
| newsOlder | 29192 | 5 | — | 0420-what-is-new.js |
| CARDS | 29199 | 7 | — | 0420-what-is-new.js |
| tryTextbook | 29207 | 5 | — | 0420-what-is-new.js |
| closeNews | 29214 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 29215 | 29 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 29259 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 29282 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 29283 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 29286 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 29297 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 29299 | 4 | — | 0430-display-digits-per-screen.js |
| deviceRegion | 29327 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 29333 | 7 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 29341 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 29346 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 29355 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 29405 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 29407 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 29423 | 6 | — | 0430-display-digits-per-screen.js |
| ruleDigits | 29433 | 7 | — | 0430-display-digits-per-screen.js |
| digitsMark | 29443 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| leastWhy | 29451 | 1 | — | 0430-display-digits-per-screen.js |
| fmtDigits | 29453 | 13 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 29474 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 29496 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 29514 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 29523 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 29540 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 29543 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 29549 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 29558 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 29568 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 29579 | 22 | — | 0430-display-digits-per-screen.js |
| roundedResult | 29604 | 4 | — | 0430-display-digits-per-screen.js |
| roundedSigns | 29608 | 5 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 29615 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 29636 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 29637 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 29651 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 29657 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 29663 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 29678 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 29782 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 29789 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 29817 | 4 | — | 0440-everyday-calculations.js |
| readBox | 29823 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 29832 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 29839 | 4 | — | 0440-everyday-calculations.js |
| monthsOf | 29846 | 1 | — | 0440-everyday-calculations.js |
| decOf | 29852 | 3 | — | 0440-everyday-calculations.js |
| decShown | 29857 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 29862 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 29863 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 29864 | 7 | — | 0440-everyday-calculations.js |
| numBox | 29873 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 29878 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 29889 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 29896 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 29920 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 29923 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 29940 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 29971 | 1 | — | 0440-everyday-calculations.js |
| taxRates | 29981 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 29986 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 29989 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 29992 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 29996 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 30007 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 30026 | 220 | — | 0440-everyday-calculations.js |
| showTable | 30248 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 30265 | 1 | — | 0440-everyday-calculations.js |
| csvText | 30267 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 30275 | 3 | — | 0440-everyday-calculations.js |
| linesOfCsv | 30279 | 7 | — | 0440-everyday-calculations.js |
| csvKeys | 30286 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 30295 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 30302 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 30309 | 14 | — | 0440-everyday-calculations.js |
| ROUNDING | 30332 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 30333 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 30337 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 30349 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 30363 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 30425 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 30458 | 79 | — | 0440-everyday-calculations.js |
| splitExact | 30545 | 13 | — | 0440-everyday-calculations.js |
| moneyExamples | 30562 | 4 | — | 0440-everyday-calculations.js |
| amountSaid | 30567 | 6 | — | 0440-everyday-calculations.js |
| openSplitTool | 30573 | 33 | — | 0440-everyday-calculations.js |
| fxOf | 30611 | 1 | — | 0440-everyday-calculations.js |
| fxMul | 30613 | 1 | — | 0440-everyday-calculations.js |
| fxPow | 30615 | 1 | — | 0440-everyday-calculations.js |
| fxRoot12 | 30618 | 6 | — | 0440-everyday-calculations.js |
| bigMoney | 30625 | 1 | — | 0440-everyday-calculations.js |
| grown | 30628 | 1 | — | 0440-everyday-calculations.js |
| openLoanTool | 30630 | 77 | — | 0440-everyday-calculations.js |
| yearLabel | 30710 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 30712 | 34 | — | 0440-everyday-calculations.js |
| investLine | 30752 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 30759 | 1 | — | 0445-everyday-calculations-2.js |
| money | 30761 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 30762 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 30764 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 30764 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 30766 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 30768 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 30771 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 30775 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 30775 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 30777 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 30778 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 30779 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 30781 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 30783 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 30796 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 30800 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 30801 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 30805 | 57 | — | 0445-everyday-calculations-2.js |
| buyLine | 30864 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 30874 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 30884 | 92 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 30982 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 31056 | 47 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 31105 | 76 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 31182 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 31226 | 10 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 31236 | 56 | — | 0445-everyday-calculations-2.js |
| eraOf | 31296 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 31303 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 31305 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 31325 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 31326 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 31327 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 31329 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 31332 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 31333 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 31379 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 31394 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 31398 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 31404 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 31410 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| CONV_KINDS | 31457 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 31473 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 31475 | 5 | — | 0460-statistics-1.js |
| statNum | 31481 | 12 | — | 0460-statistics-1.js |
| statNumAll | 31496 | 5 | — | 0460-statistics-1.js |
| statVal | 31505 | 4 | — | 0460-statistics-1.js |
| statPlain | 31517 | 3 | — | 0460-statistics-1.js |
| statTextTo | 31528 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 31540 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 31552 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 31565 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 31572 | 4 | — | 0460-statistics-1.js |
| statMedian | 31582 | 1 | — | 0460-statistics-1.js |
| statSum | 31586 | 5 | — | 0460-statistics-1.js |
| statOne | 31592 | 17 | — | 0460-statistics-1.js |
| allSame | 31612 | 1 | — | 0460-statistics-1.js |
| statLine | 31615 | 17 | — | 0460-statistics-1.js |
| statR2 | 31634 | 10 | — | 0460-statistics-1.js |
| statModels | 31645 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 31762 | 5 | — | 0460-statistics-1.js |
| noteAmount | 31776 | 1 | — | 0460-statistics-1.js |
| notePut | 31777 | 1 | — | 0460-statistics-1.js |
| noteSum | 31778 | 1 | — | 0460-statistics-1.js |
| cellPut | 31781 | 1 | — | 0460-statistics-1.js |
| cellSum | 31782 | 1 | — | 0460-statistics-1.js |
| noteExpand | 31783 | 21 | — | 0460-statistics-1.js |
| slipKey | 31832 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 31834 | 155 | — | 0460-statistics-1.js |
| importDecode | 32006 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 32024 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 32045 | 7 | — | 0460-statistics-1.js |
| importParse | 32053 | 33 | — | 0460-statistics-1.js |
| importFailText | 32086 | 12 | — | 0460-statistics-1.js |
| messageSheet | 32100 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 32115 | 74 | statImport | 0460-statistics-1.js |
| openImportFile | 32191 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 32215 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 32221 | 2 | — | 0460-statistics-1.js |
| noteWord | 32225 | 1 | — | 0460-statistics-1.js |
| noteUses | 32227 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 32241 | 708 | statImport | 0460-statistics-1.js |
| statLgamma | 32954 | 9 | — | 0470-statistics-2.js |
| DISTS | 32964 | 7 | — | 0470-statistics-2.js |
| distCheck | 32973 | 7 | — | 0470-statistics-2.js |
| distPdf | 32981 | 14 | — | 0470-statistics-2.js |
| distMoments | 33016 | 7 | — | 0470-statistics-2.js |
| distRange | 33023 | 8 | — | 0470-statistics-2.js |
| distExpr | 33037 | 14 | — | 0470-statistics-2.js |
| chisqQuantile | 33052 | 12 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 33072 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 33115 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 33143 | 15 | — | 0470-statistics-2.js |
| niceTicks | 33159 | 8 | — | 0470-statistics-2.js |
| tickNum | 33167 | 1 | — | 0470-statistics-2.js |
| binStep | 33171 | 10 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 33182 | 1 | — | 0470-statistics-2.js |
| fitLocked | 33184 | 1 | — | 0470-statistics-2.js |
| statsNow | 33190 | 1 | — | 0470-statistics-2.js |
| statsWith | 33197 | 7 | — | 0470-statistics-2.js |
| statOneDec | 33209 | 20 | — | 0470-statistics-2.js |
| statSqrt | 33232 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 33246 | 750 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| fuelAsk | 34000 | 4 | — | 0470-statistics-2.js |
| fuelQuot | 34006 | 5 | — | 0470-statistics-2.js |
| unitKind | 34024 | 1 | — | 0470-statistics-2.js |
| convUnits | 34027 | 1 | — | 0470-statistics-2.js |
| unitShort | 34029 | 1 | — | 0470-statistics-2.js |
| unitName | 34031 | 1 | — | 0470-statistics-2.js |
| unitMeasures | 34033 | 1 | — | 0470-statistics-2.js |
| unitKindName | 34034 | 1 | — | 0470-statistics-2.js |
| unitGroup | 34036 | 1 | — | 0470-statistics-2.js |
| unitBeside | 34038 | 4 | — | 0470-statistics-2.js |
| plainText | 34048 | 1 | — | 0470-statistics-2.js |
| currencyPlaces | 34050 | 6 | — | 0470-statistics-2.js |
| currencySign | 34057 | 6 | — | 0470-statistics-2.js |
| currencyOtherSigns | 34064 | 5 | — | 0470-statistics-2.js |
| unitFlag | 34070 | 1 | — | 0470-statistics-2.js |
| usualUnits | 34072 | 2 | — | 0470-statistics-2.js |
| lastUnits | 34075 | 1 | — | 0470-statistics-2.js |
| unitParts | 34077 | 13 | — | 0470-statistics-2.js |
| unitWords | 34091 | 1 | — | 0470-statistics-2.js |
| unitFind | 34093 | 21 | — | 0470-statistics-2.js |
| pickUnit | 34115 | 33 | — | 0470-statistics-2.js |
| openConverter | 34150 | 5 | — | 0470-statistics-2.js |
| convertPane | 34162 | 6 | — | 0470-statistics-2.js |
| buildConverter | 34169 | 258 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolMatches | 34631 | 6 | — | 0480-tools-1.js |
| toolTexts | 34642 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 34655 | 1 | — | 0480-tools-1.js |
| loadIT0 | 34664 | 4 | — | 0480-tools-1.js |
| toolMoment | 34673 | 1 | — | 0480-tools-1.js |
| toolCopy | 34674 | 1 | — | 0480-tools-1.js |
| toolKeep | 34675 | 1 | — | 0480-tools-1.js |
| toolMemo | 34677 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 34678 | 1 | — | 0480-tools-1.js |
| itApi | 34679 | 8 | — | 0480-tools-1.js |
| loadCAD | 34688 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 34694 | 4 | — | 0480-tools-1.js |
| cadApi | 34698 | 12 | — | 0480-tools-1.js |
| openCAD | 34710 | 4 | — | 0480-tools-1.js |
| pickCad | 34716 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 34741 | 8 | — | 0480-tools-1.js |
| cadArrived | 34749 | 26 | — | 0480-tools-1.js |
| loadAR | 34776 | 1 | — | 0480-tools-1.js |
| loadAR0 | 34779 | 4 | — | 0480-tools-1.js |
| arApi | 34785 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 34792 | 3 | — | 0480-tools-1.js |
| loadTech | 34798 | 4 | — | 0480-tools-1.js |
| jsonOf | 34802 | 1 | — | 0480-tools-1.js |
| techApi | 34803 | 23 | — | 0480-tools-1.js |
| openTech | 34826 | 3 | — | 0480-tools-1.js |
| openToolLine | 34830 | 1 | — | 0480-tools-1.js |
| itKindOf | 34835 | 17 | — | 0480-tools-1.js |
| itWork | 34852 | 4 | — | 0480-tools-1.js |
| itPreview | 34857 | 8 | — | 0480-tools-1.js |
| itCommit | 34866 | 13 | — | 0480-tools-1.js |
| updateItBand | 34882 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 34898 | 3 | — | 0480-tools-1.js |
| useTool | 34901 | 12 | — | 0480-tools-1.js |
| toolRow | 34913 | 5 | — | 0480-tools-1.js |
| openTools | 34919 | 59 | — | 0480-tools-1.js |
| PH_CATS | 34987 | 2 | — | 0480-tools-1.js |
| PV | 34990 | 23 | — | 0480-tools-1.js |
| PHYS | 35015 | 146 | — | 0480-tools-1.js |
| typedSig | 35163 | 8 | — | 0480-tools-1.js |
| sigRound | 35175 | 17 | — | 0480-tools-1.js |
| unitShow | 35193 | 1 | — | 0480-tools-1.js |
| supNum | 35194 | 1 | — | 0480-tools-1.js |
| unitDim | 35197 | 8 | — | 0480-tools-1.js |
| closedExpr | 35208 | 1 | — | 0480-tools-1.js |
| physValue | 35209 | 16 | — | 0480-tools-1.js |
| physParse | 35226 | 6 | — | 0480-tools-1.js |
| physAsk | 35245 | 1 | — | 0480-tools-1.js |
| physGate | 35247 | 21 | — | 0480-tools-1.js |
| physSolve | 35268 | 52 | — | 0480-tools-1.js |
| openPhysicsTool | 35320 | 189 | — | 0480-tools-1.js |
| PR_UNITS | 35517 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 35518 | 1 | — | 0480-tools-1.js |
| prRng | 35521 | 5 | — | 0480-tools-1.js |
| prGcd | 35526 | 1 | — | 0480-tools-1.js |
| prQ | 35527 | 1 | — | 0480-tools-1.js |
| prQtext | 35528 | 1 | — | 0480-tools-1.js |
| prPoly | 35531 | 9 | — | 0480-tools-1.js |
| prMake | 35541 | 75 | — | 0480-tools-1.js |
| prSteps | 35617 | 1 | — | 0480-tools-1.js |
| prAsk | 35618 | 6 | — | 0480-tools-1.js |
| prAnswer | 35625 | 8 | — | 0480-tools-1.js |
| prParts | 35634 | 7 | — | 0480-tools-1.js |
| prJudge | 35642 | 23 | — | 0480-tools-1.js |
| prHint | 35666 | 11 | — | 0480-tools-1.js |
| prRedo | 35677 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 35678 | 1 | — | 0480-tools-1.js |
| prRedoDel | 35679 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 35683 | 2 | — | 0480-tools-1.js |
| prIsIT | 35685 | 1 | — | 0480-tools-1.js |
| prSub | 35686 | 1 | — | 0480-tools-1.js |
| prGroup4 | 35687 | 1 | — | 0480-tools-1.js |
| prMakeIT | 35688 | 76 | — | 0480-tools-1.js |
| prAskIT | 35764 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 35790 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 35802 | 18 | — | 0480-tools-1.js |
| prHintIT | 35821 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 35849 | 32 | — | 0480-tools-1.js |
| itGoName | 35997 | 6 | — | 0490-tools-2.js |
| itGo | 36003 | 4 | — | 0490-tools-2.js |
| itIndexInto | 36008 | 23 | — | 0490-tools-2.js |
| openITIndex | 36031 | 12 | — | 0490-tools-2.js |
| prPrintPage | 36045 | 13 | — | 0490-tools-2.js |
| prPrint | 36058 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 36068 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 36178 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 36262 | 1 | — | 0490-tools-2.js |
| cardOf | 36271 | 1 | — | 0490-tools-2.js |
| levelName | 36272 | 1 | — | 0490-tools-2.js |
| openLearn | 36273 | 31 | — | 0490-tools-2.js |
| cardGraph | 36305 | 37 | — | 0490-tools-2.js |
| cardExample | 36346 | 18 | — | 0490-tools-2.js |
| cardSection | 36364 | 1 | — | 0490-tools-2.js |
| symLearned | 36381 | 1 | — | 0490-tools-2.js |
| symDictInto | 36382 | 25 | — | 0490-tools-2.js |
| symExample | 36411 | 7 | — | 0490-tools-2.js |
| symSlider | 36419 | 28 | — | 0490-tools-2.js |
| openSymCard | 36448 | 25 | — | 0490-tools-2.js |
| openSymPractice | 36475 | 33 | — | 0490-tools-2.js |
| openCard | 36509 | 35 | — | 0490-tools-2.js |
| autoArgs | 36545 | 1 | — | 0490-tools-2.js |
| openAutoCard | 36546 | 27 | — | 0490-tools-2.js |
| keyWhere | 36577 | 8 | — | 0490-tools-2.js |
| howShown | 36585 | 1 | — | 0490-tools-2.js |
| howGo | 36586 | 1 | — | 0490-tools-2.js |
| howRow | 36587 | 9 | — | 0490-tools-2.js |
| cardForLine | 36597 | 24 | — | 0490-tools-2.js |
| cardKeys | 36622 | 1 | — | 0490-tools-2.js |
| cardHow | 36627 | 7 | — | 0490-tools-2.js |
| lsE | 36635 | 1 | — | 0490-tools-2.js |
| lsS | 36636 | 1 | — | 0490-tools-2.js |
| ownText | 36638 | 1 | — | 0490-tools-2.js |
| lessonFill | 36649 | 10 | — | 0490-tools-2.js |
| prHow | 36661 | 1 | — | 0490-tools-2.js |
| unitSheet | 36664 | 10 | — | 0490-tools-2.js |
| newestLine | 36677 | 1 | — | 0490-tools-2.js |
| openToolId | 36678 | 1 | — | 0490-tools-2.js |
| open3dTry | 36680 | 7 | — | 0490-tools-2.js |
| needLine | 36687 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 36688 | 36 | — | 0490-tools-2.js |
| openAppCard | 36724 | 9 | — | 0490-tools-2.js |
| ownFormulas | 36743 | 4 | — | 0490-tools-2.js |
| openAreaTool | 36748 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 36756 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 36768 | 8 | — | 0500-lists.js |
| openLists | 36776 | 6 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 36800 | 2 | — | 0510-result-actions.js |
| copyActs | 36802 | 1 | — | 0510-result-actions.js |
| valueSheet | 36803 | 6 | — | 0510-result-actions.js |
| resultSheet | 36817 | 11 | — | 0510-result-actions.js |
| shownToEngine | 36830 | 7 | — | 0510-result-actions.js |
| keepResult | 36845 | 8 | — | 0510-result-actions.js |
| keepResultLine | 36855 | 51 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 37031 | 208 | S, lastSaved | 0520-settings.js |
| settingsChanged | 37239 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| chipNeeded | 37281 | 1 | — | 0520-settings.js |
| updateChips | 37282 | 12 | — | 0520-settings.js |
| fitBar | 37302 | 6 | — | 0520-settings.js |
| fitEntry | 37327 | 28 | — | 0520-settings.js |
| fieldInSight | 37357 | 6 | — | 0520-settings.js |
| setPrecisionNow | 37367 | 10 | — | 0520-settings.js |
| precisionOther | 37378 | 6 | — | 0520-settings.js |
| cycle | 37384 | 7 | — | 0520-settings.js |
| quickNow | 37395 | 1 | — | 0520-settings.js |
| quickSheet | 37396 | 21 | sheetResolve | 0520-settings.js |
| setQuick | 37418 | 6 | — | 0520-settings.js |
| saveSettings | 37429 | 7 | lastSaved | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 37447 | 5 | — | 0530-about.js |
| shareApp | 37453 | 6 | — | 0530-about.js |
| sendFeedback | 37461 | 9 | — | 0530-about.js |
| openAbout | 37470 | 53 | — | 0530-about.js |
| loadLicenses | 37524 | 10 | — | 0530-about.js |
| openLicenses | 37534 | 25 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 37563 | 1 | — | 0540-pro.js |
| proPrompt | 37569 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 37606 | 5 | — | 0540-pro.js |
| openTerms | 37614 | 1 | — | 0540-pro.js |
| cautionLine | 37620 | 4 | — | 0540-pro.js |
| joinSentences | 37625 | 4 | — | 0540-pro.js |
| PRO_FIXED | 37630 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 37642 | 1 | — | 0540-pro.js |
| PRO_LINE | 37644 | 24 | — | 0540-pro.js |
| PRO_INFO | 37669 | 32 | — | 0540-pro.js |
| proFeatures | 37705 | 7 | — | 0540-pro.js |
| proIco | 37735 | 6 | — | 0540-pro.js |
| freeFeatures | 37742 | 6 | — | 0540-pro.js |
| openPro | 37748 | 7 | — | 0540-pro.js |
| proStrip | 37759 | 18 | — | 0540-pro.js |
| fillPro | 37777 | 78 | — | 0540-pro.js |
| buyPro | 37855 | 4 | — | 0540-pro.js |
| restorePro | 37859 | 5 | — | 0540-pro.js |
| proChanged | 37865 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 37881 | 30 | — | 0550-export.js |
| plainNumber | 37916 | 4 | — | 0550-export.js |
| clearHistImport | 37928 | 4 | histImport | 0550-export.js |
| importHistory | 37932 | 6 | histImport | 0550-export.js |
| csvContext | 37953 | 6 | — | 0550-export.js |
| readContext | 37959 | 13 | — | 0550-export.js |
| mapSnapshot | 37972 | 1 | — | 0550-export.js |
| fitFormOk | 37977 | 1 | — | 0550-export.js |
| histArith | 37978 | 1 | — | 0550-export.js |
| histValueOk | 37979 | 1 | — | 0550-export.js |
| saysExact | 37982 | 1 | — | 0550-export.js |
| keptValueOk | 37983 | 1 | — | 0550-export.js |
| histDec | 37991 | 1 | — | 0550-export.js |
| histKindCell | 37999 | 1 | — | 0550-export.js |
| histValueCell | 38007 | 1 | — | 0550-export.js |
| histSolFits | 38010 | 9 | — | 0550-export.js |
| histValueFits | 38022 | 21 | — | 0550-export.js |
| histToolFromFile | 38047 | 15 | — | 0550-export.js |
| exprForm | 38066 | 1 | — | 0550-export.js |
| histKeyExpr | 38067 | 1 | — | 0550-export.js |
| histFromComma | 38069 | 7 | — | 0550-export.js |
| histFromFile | 38080 | 6 | — | 0550-export.js |
| histExprFromFile | 38089 | 4 | — | 0550-export.js |
| histMinute | 38095 | 1 | — | 0550-export.js |
| histFileSame | 38108 | 23 | — | 0550-export.js |
| histAnswerKey | 38134 | 6 | — | 0550-export.js |
| histSameLine | 38143 | 2 | — | 0550-export.js |
| renumberRead | 38149 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 38164 | 6 | — | 0550-export.js |
| parseHistoryFile | 38171 | 98 | — | 0550-export.js |
| histCsvKey | 38294 | 1 | — | 0550-export.js |
| readHistoryFile | 38303 | 85 | histPinned | 0550-export.js |
| historyFileText | 38392 | 1 | — | 0550-export.js |
| exportHistory | 38395 | 18 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 38419 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 38424 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 38432 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 38442 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 38448 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 38457 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 38475 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 38505 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 38528 | 7 | — | 0560-quick-ways-into-the.js |
| saveText | 38540 | 11 | savingWhat | 0560-quick-ways-into-the.js |
| fileSaved | 38551 | 15 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 38589 | 7 | — | 0570-back-pause.js |
| resetKeys | 38600 | 5 | — | 0570-back-pause.js |
| resetSheet | 38605 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 38630 | 12 | — | 0570-back-pause.js |
| undoReady | 38644 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 38648 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 38650 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 38653 | 7 | — | 0570-back-pause.js |
| resetAll | 38660 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 38690 | 5 | — | 0570-back-pause.js |
| putBackDefs | 38699 | 23 | — | 0570-back-pause.js |
| defsOf | 38722 | 1 | — | 0570-back-pause.js |
| namesGone | 38724 | 10 | — | 0570-back-pause.js |
| putBackLater | 38737 | 7 | — | 0570-back-pause.js |
| lostSheet | 38746 | 10 | — | 0570-back-pause.js |
| resetUndo | 38756 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 38817 | 7 | — | 0570-back-pause.js |
| backupPartOf | 38826 | 4 | — | 0570-back-pause.js |
| plainObj | 38830 | 1 | — | 0570-back-pause.js |
| keptInner | 38832 | 1 | — | 0570-back-pause.js |
| nameOk | 38834 | 1 | — | 0570-back-pause.js |
| textOk | 38835 | 1 | — | 0570-back-pause.js |
| defVarOk | 38836 | 1 | — | 0570-back-pause.js |
| defFuncOk | 38837 | 1 | — | 0570-back-pause.js |
| symIdsOk | 38840 | 2 | — | 0570-back-pause.js |
| backupValue | 38843 | 57 | — | 0570-back-pause.js |
| backupCheck | 38903 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 38952 | 4 | — | 0570-back-pause.js |
| utf8Size | 38977 | 10 | — | 0570-back-pause.js |
| megabytes | 38987 | 1 | — | 0570-back-pause.js |
| groupedInt | 38988 | 1 | — | 0570-back-pause.js |
| backupOver | 38990 | 35 | — | 0570-back-pause.js |
| backupData | 39026 | 24 | — | 0570-back-pause.js |
| backupExport | 39050 | 31 | — | 0570-back-pause.js |
| backupSaved | 39082 | 12 | — | 0570-back-pause.js |
| backupImportPick | 39096 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 39114 | 13 | — | 0570-back-pause.js |
| backupArrived | 39128 | 7 | — | 0570-back-pause.js |
| backupSheet | 39136 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 39166 | 1 | — | 0570-back-pause.js |
| defineEach | 39168 | 13 | — | 0570-back-pause.js |
| backupApply | 39181 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 39232 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 39233 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 39266 | 3 | — | 0580-boot.js |
| activeSkin | 39269 | 1 | — | 0580-boot.js |
| skinFace | 39271 | 6 | — | 0580-boot.js |
| openSettingAt | 39278 | 8 | — | 0580-boot.js |
| openThemes | 39287 | 5 | — | 0580-boot.js |
| closeSkinTip | 39297 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 39298 | 21 | skinTip | 0580-boot.js |
| tellBars | 39322 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 39332 | 7 | — | 0580-boot.js |
| addKeyHint | 39340 | 4 | — | 0580-boot.js |
| syncKeyHints | 39344 | 6 | — | 0580-boot.js |
| fitKeyHints | 39352 | 13 | — | 0580-boot.js |
| applyTheme | 39366 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 39397 | 18 | ratesTime | 0580-boot.js |
| localizeStatic | 39422 | 18 | — | 0580-boot.js |
| chooseLanguage | 39443 | 5 | — | 0580-boot.js |
| langAutoLabel | 39449 | 5 | — | 0580-boot.js |
| langAutoNote | 39454 | 1 | — | 0580-boot.js |
| setLanguage | 39455 | 27 | — | 0580-boot.js |
| laterScript | 39511 | 23 | — | 0580-boot.js |
| holdTaps | 39536 | 18 | — | 0580-boot.js |
| readKatex | 39555 | 19 | — | 0580-boot.js |
| wordsMoved | 39578 | 7 | — | 0580-boot.js |
| afterStart | 39585 | 1 | — | 0580-boot.js |
| boot | 39586 | 35 | — | 0580-boot.js |
| startEngine | 39623 | 1 | engineTry | 0580-boot.js |
| tryEngine | 39625 | 47 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
| bootInTwo | 39672 | 7 | — | 0580-boot.js |
