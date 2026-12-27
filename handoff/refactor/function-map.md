# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 39,209、ページの関数の一番上の関数 1,801、共有の変数（let）123。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 24705 | 786 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 32865 | 750 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 31883 | 685 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 26125 | 533 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5722 | 270 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| buildConverter | 33778 | 256 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| modelOverlay | 24449 | 251 | 3D plot | 0310-3d-plot-3.js |
| openSections | 27579 | 247 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| simpleTool | 29686 | 220 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openPlot | 14783 | 213 | sliders (1.15.0) | 0190-sliders.js |
| openSettings | 36633 | 208 | settings | 0520-settings.js |
| curveSolidShape | 18151 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 26794 | 202 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 23534 | 196 | 3D plot | 0310-3d-plot-3.js |
| openWhole | 9691 | 191 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 20840 | 189 | 3D plot | 0290-3d-plot-1.js |
| openPhysicsTool | 34925 | 189 | tools | 0480-tools-1.js |
| surfacePaint | 22527 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 21612 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 18374 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| applyHistEdit | 12206 | 161 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| liquidMesh | 23326 | 161 | 3D plot | 0300-3d-plot-2.js |
| notePasteRead | 31476 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 28008 | 154 | user definitions | 0380-user-definitions.js |
| buildVolume3d | 18938 | 146 | volume (3D graph) | 0260-volume.js |
| PHYS | 34621 | 146 | tools | 0480-tools-1.js |
| revShells | 17630 | 145 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| buildRevolution | 17894 | 143 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| casTry | 5032 | 142 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| setupPlotGestures | 15487 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 12376 | 20 | 18 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1873 | 7 | 10 | addToolLine, commitWork, keepResultLine, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2868 | 17 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| histNo | 1695 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 11433 | 40 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1880 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2373 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| ratesTime | 28189 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 8806 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2835 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 28302 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 31755 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1877 | 57 | 2 | keepLine, releaseKept |
| histSel | 1855 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1882 | 8 | 2 | liveCell, liveCellOff |
| page | 2164 | 8 | 2 | setPage, settingsChanged |
| sugData | 13526 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1857 | 5 | 2 | memAdd, memOp |
| backupTip | 38830 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1855 | 4 | 2 | closeNews, showNews |
| fromBand | 1883 | 4 | 2 | hideFromBand, showFromBand |
| stopping | 5651 | 4 | 2 | commit, commitWork |
| ansLater | 569 | 3 | 2 | ansAgain, ansBack |
| committing | 5651 | 3 | 2 | commit, commitWork |
| skinTip | 38895 | 3 | 2 | closeSkinTip, maybeSkinTip |
| toastTimer | 347 | 2 | 2 | hideToast, toast |
| histQuery | 1855 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1882 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1953 | 2 | 2 | autoFold, foldKeys |
| refitT | 852 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 936 | 1 | 2 | openSettings, saveSettings |
| livePending | 1881 | 1 | 2 | exprChanged, showPreview |
| previewAgain | 3588 | 1 | 2 | runPreview, stopPreview |
| commitWaiting | 5651 | 1 | 2 | commitWork, startEngine |
| nextOpts | 12865 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 13526 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 37524 | 1 | 2 | clearHistImport, importHistory |
| savingWhat | 38138 | 1 | 2 | fileSaved, saveText |
| S | 901 | 81 | 1 | openSettings |
| NF | 968 | 46 | 1 | applyNumFmt |
| commaMode | 968 | 30 | 1 | applyNumFmt |
| engineReady | 3588 | 11 | 1 | startEngine |
| ansNos | 1713 | 10 | 1 | setAnsNos |
| PRO | 1254 | 6 | 1 | proChanged |
| dualKeys | 2373 | 6 | 1 | applyDualKeys |
| keysFolded | 2417 | 6 | 1 | foldKeys |
| rpnKeys | 2328 | 5 | 1 | buildKeypad |
| histTouching | 1896 | 4 | 1 | histTouchEnd |
| digitsSeen | 29102 | 4 | 1 | digitsMark |
| histReveal | 1886 | 3 | 1 | revealHistLine |
| pinch | 2013 | 3 | 1 | bindPinch |
| engineName | 37038 | 3 | 1 | startEngine |
| ansFromPage | 579 | 2 | 1 | setAnsFromPage |
| liveRes | 1881 | 2 | 1 | showPreview |
| progEl | 2545 | 2 | 1 | progBand |
| rpnEl | 2745 | 2 | 1 | rpnPaint |
| previewTimer | 3588 | 2 | 1 | exprChanged |
| busyTimer | 5651 | 2 | 1 | commitWork |
| flashTimer | 6015 | 2 | 1 | flashRecorded |
| iRad | 15898 | 2 | 1 | computeCurveSolid |

## 部分ごとの関数


### helpers

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| tr | 337 | 1 | — | 0020-helpers.js |
| trf | 340 | 1 | — | 0020-helpers.js |
| vibrate | 345 | 1 | — | 0020-helpers.js |
| toast | 350 | 10 | toastTimer | 0020-helpers.js |
| heldNote | 379 | 5 | heldTimer | 0020-helpers.js |
| hideToast | 384 | 7 | toastTimer | 0020-helpers.js |
| copyText | 393 | 4 | — | 0020-helpers.js |
| openUrl | 397 | 4 | — | 0020-helpers.js |
| manualLang | 411 | 1 | — | 0020-helpers.js |
| manualUrl | 412 | 1 | — | 0020-helpers.js |
| manualPdf | 413 | 1 | — | 0020-helpers.js |
| loadManual | 414 | 11 | — | 0020-helpers.js |
| openManualWeb | 426 | 4 | — | 0020-helpers.js |
| openManual | 431 | 13 | — | 0020-helpers.js |
| renderManual | 444 | 33 | — | 0020-helpers.js |
| manualGo | 477 | 6 | — | 0020-helpers.js |

### bridge

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| pass | 535 | 1 | — | 0030-bridge.js |
| setAnsFromPage | 585 | 1 | ansFromPage | 0030-bridge.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| textMax | 830 | 1 | — | 0040-settings.js |
| clampText | 831 | 1 | — | 0040-settings.js |
| textFactor | 832 | 1 | — | 0040-settings.js |
| textScale | 833 | 1 | — | 0040-settings.js |
| histScale | 834 | 1 | — | 0040-settings.js |
| wrapMode | 842 | 1 | — | 0040-settings.js |
| wrapChars | 843 | 1 | — | 0040-settings.js |
| applyWrap | 844 | 5 | — | 0040-settings.js |
| applyTextSize | 853 | 16 | fitScales, refitT | 0040-settings.js |
| refitLines | 869 | 5 | refitT | 0040-settings.js |
| setTextFactor | 876 | 8 | — | 0040-settings.js |

### number format

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| deviceLocale | 950 | 4 | — | 0050-number-format.js |
| localeFormat | 957 | 11 | — | 0050-number-format.js |
| groupLike | 975 | 14 | — | 0050-number-format.js |
| applyNumFmt | 990 | 5 | NF, commaMode | 0050-number-format.js |
| mapSeps | 1029 | 14 | — | 0050-number-format.js |
| isDigit | 1043 | 1 | — | 0050-number-format.js |
| ungroupDots | 1049 | 5 | — | 0050-number-format.js |
| unApart | 1057 | 1 | — | 0050-number-format.js |
| toInternal | 1058 | 12 | — | 0050-number-format.js |
| basedPoint | 1071 | 1 | — | 0050-number-format.js |
| toDisplay | 1076 | 1 | — | 0050-number-format.js |
| answerDisplay | 1078 | 1 | — | 0050-number-format.js |
| withSigns | 1079 | 7 | — | 0050-number-format.js |
| displayed | 1086 | 8 | — | 0050-number-format.js |
| mathSource | 1111 | 13 | — | 0050-number-format.js |
| commaMath | 1125 | 17 | — | 0050-number-format.js |
| decSign | 1143 | 1 | — | 0050-number-format.js |
| digitSpaces | 1155 | 27 | — | 0050-number-format.js |
| groupedRun | 1185 | 11 | — | 0050-number-format.js |
| barsProblem | 1199 | 5 | — | 0050-number-format.js |
| formatProblem | 1205 | 37 | — | 0050-number-format.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| readPro | 1255 | 8 | — | 0060-pro.js |
| proOffered | 1263 | 1 | — | 0060-pro.js |
| hasPro | 1264 | 1 | — | 0060-pro.js |
| proGate | 1335 | 6 | — | 0060-pro.js |
| maxPrecision | 1341 | 1 | — | 0060-pro.js |
| try3dLeft | 1351 | 4 | — | 0060-pro.js |
| can3d | 1355 | 1 | — | 0060-pro.js |
| may3d | 1357 | 1 | — | 0060-pro.js |
| open3dOk | 1359 | 6 | — | 0060-pro.js |
| startTry3d | 1365 | 6 | — | 0060-pro.js |
| endTry3d | 1372 | 7 | — | 0060-pro.js |
| showTry3d | 1379 | 1 | — | 0060-pro.js |
| trycadLeft | 1384 | 1 | — | 0060-pro.js |
| trycadMark | 1388 | 1 | — | 0060-pro.js |
| trycadWasOn | 1389 | 1 | — | 0060-pro.js |
| cadOk | 1390 | 12 | — | 0060-pro.js |
| endTrycad | 1402 | 6 | — | 0060-pro.js |
| left3d | 1410 | 6 | — | 0060-pro.js |
| reviewApi | 1440 | 4 | — | 0060-pro.js |
| reviewRec | 1444 | 1 | — | 0060-pro.js |
| installTime | 1452 | 6 | — | 0060-pro.js |
| reviewWhy | 1459 | 22 | — | 0060-pro.js |
| reviewMoment | 1482 | 6 | — | 0060-pro.js |
| askReview | 1488 | 6 | — | 0060-pro.js |
| reviewNote | 1494 | 1 | — | 0060-pro.js |
| noteUse | 1500 | 5 | — | 0060-pro.js |
| countGoodAnswer | 1505 | 9 | — | 0060-pro.js |
| reviewDone | 1515 | 7 | — | 0060-pro.js |
| decimalsOnly | 1529 | 1 | — | 0060-pro.js |
| withFraction | 1531 | 1 | — | 0060-pro.js |
| optsFor | 1532 | 4 | — | 0060-pro.js |
| addNotes | 1539 | 4 | — | 0060-pro.js |
| exactBeside | 1546 | 4 | — | 0060-pro.js |
| plainerForms | 1550 | 18 | — | 0060-pro.js |
| engineOpts | 1568 | 7 | — | 0060-pro.js |
| timeLimit | 1600 | 3 | — | 0060-pro.js |

### history

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fitHistory | 1618 | 14 | — | 0070-history.js |
| histLineCheck | 1660 | 16 | — | 0070-history.js |
| validAnsNo | 1676 | 1 | — | 0070-history.js |
| histNoOf | 1694 | 1 | — | 0070-history.js |
| numberLines | 1697 | 6 | histNo | 0070-history.js |
| ansSkip | 1712 | 1 | — | 0070-history.js |
| setAnsNos | 1721 | 4 | ansNos | 0070-history.js |
| ansOf | 1727 | 13 | — | 0070-history.js |
| ansFollowHistory | 1742 | 9 | — | 0070-history.js |
| ansOfNow | 1752 | 7 | — | 0070-history.js |
| keepAsAns | 1761 | 15 | — | 0070-history.js |
| ansAgain | 1776 | 22 | ansLater | 0070-history.js |
| ansNowIndex | 1799 | 6 | — | 0070-history.js |
| ansNowAt | 1806 | 6 | — | 0070-history.js |
| toAsk | 1827 | 1 | — | 0070-history.js |
| askUses | 1828 | 16 | — | 0070-history.js |
| saveHistoryNow | 1845 | 1 | — | 0070-history.js |
| trimHistory | 1848 | 6 | — | 0070-history.js |

### elements

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stickEnd | 1907 | 6 | histStickT | 0080-elements-1.js |
| histToEnd | 1913 | 1 | — | 0080-elements-1.js |
| histUser | 1914 | 1 | — | 0080-elements-1.js |
| pinHistHere | 1915 | 1 | histPinned | 0080-elements-1.js |
| markHistScrolled | 1941 | 4 | histScrolled | 0080-elements-1.js |
| autoFold | 1956 | 10 | autoFolded | 0080-elements-1.js |
| keysBackAtEnd | 1967 | 5 | histPinned, histStickTill, histStickY | 0080-elements-1.js |
| histTouchEnd | 1989 | 1 | histDragged, histFlingTill, histTouching, histUserTill | 0080-elements-1.js |
| keepHistEnd | 1995 | 5 | — | 0080-elements-1.js |
| pinchBusy | 2014 | 1 | — | 0080-elements-1.js |
| pinchApply | 2017 | 9 | — | 0080-elements-1.js |
| freezeLong | 2030 | 9 | — | 0080-elements-1.js |
| thawLong | 2039 | 1 | — | 0080-elements-1.js |
| bindPinch | 2040 | 26 | pinch, pinchDone, pinchTipTimer | 0080-elements-1.js |
| varText | 2150 | 1 | — | 0080-elements-1.js |
| makeKey | 2189 | 46 | — | 0080-elements-1.js |
| bindPress | 2238 | 25 | — | 0080-elements-1.js |
| openVarPop | 2266 | 12 | — | 0080-elements-1.js |
| placeVarPop | 2278 | 6 | — | 0080-elements-1.js |
| closeVarPop | 2284 | 1 | — | 0080-elements-1.js |
| symPage | 2288 | 23 | — | 0080-elements-1.js |
| symFields | 2312 | 12 | — | 0080-elements-1.js |
| buildKeypad | 2329 | 39 | naturalRow, rpnKeys | 0080-elements-1.js |
| applyDualKeys | 2375 | 17 | dualKeys, page2 | 0080-elements-1.js |
| compactKeys | 2398 | 1 | — | 0080-elements-1.js |
| applyCompactKeys | 2399 | 12 | — | 0080-elements-1.js |
| foldKeys | 2418 | 16 | autoFolded, keysFolded | 0080-elements-1.js |
| bindKeySwipes | 2434 | 35 | — | 0080-elements-1.js |
| setPage | 2469 | 13 | page, page2 | 0080-elements-1.js |
| renderPage | 2482 | 13 | — | 0080-elements-1.js |
| updateToolbar | 2495 | 9 | — | 0080-elements-1.js |
| progOn | 2515 | 1 | — | 0080-elements-1.js |
| progDigitOk | 2516 | 4 | — | 0080-elements-1.js |
| progType | 2521 | 7 | — | 0080-elements-1.js |
| progInt | 2529 | 5 | — | 0080-elements-1.js |
| progParts | 2534 | 11 | — | 0080-elements-1.js |
| progBand | 2546 | 10 | progEl | 0080-elements-1.js |
| progSave | 2556 | 1 | — | 0080-elements-1.js |
| rpnClean | 2572 | 10 | — | 0080-elements-1.js |
| rpnItem | 2583 | 8 | — | 0080-elements-1.js |
| rpnLine | 2592 | 1 | — | 0080-elements-1.js |
| rpnFill | 2594 | 6 | — | 0080-elements-1.js |
| rpnRenumber | 2601 | 7 | — | 0080-elements-1.js |
| rpnAllowed | 2608 | 1 | — | 0080-elements-1.js |
| rpnSave | 2610 | 1 | — | 0080-elements-1.js |
| rpnSnap | 2611 | 1 | — | 0080-elements-1.js |
| rpnKey | 2615 | 7 | — | 0080-elements-1.js |
| rpnArg | 2625 | 14 | — | 0080-elements-1.js |
| rpnWork | 2642 | 8 | commitUnc | 0080-elements-1.js |
| histEditing | 2652 | 1 | — | 0080-elements-1.js |
| rpnTake | 2653 | 16 | — | 0080-elements-1.js |
| rpnOp | 2669 | 25 | — | 0080-elements-1.js |
| rpnEnter | 2694 | 11 | — | 0080-elements-1.js |
| rpnSwap | 2705 | 11 | — | 0080-elements-1.js |
| rpnDrop | 2716 | 6 | — | 0080-elements-1.js |
| rpnUndo | 2722 | 7 | — | 0080-elements-1.js |
| rpnShown | 2733 | 12 | — | 0080-elements-1.js |
| rpnPaint | 2746 | 29 | rpnEl | 0080-elements-1.js |
| fitRpn | 2775 | 1 | — | 0080-elements-1.js |
| openProgKeys | 2778 | 6 | — | 0080-elements-1.js |
| progRefresh | 2785 | 5 | progLast | 0080-elements-1.js |
| progPaint | 2790 | 37 | — | 0080-elements-1.js |
| offerUndo | 2836 | 5 | undoText | 0080-elements-1.js |
| dropUndo | 2841 | 5 | undoText | 0080-elements-1.js |
| setExpr | 2859 | 6 | — | 0080-elements-1.js |
| nfOpts | 2869 | 1 | — | 0080-elements-1.js |
| tgt | 2873 | 1 | — | 0080-elements-1.js |
| boxed | 2873 | 1 | — | 0080-elements-1.js |
| targetChanged | 2876 | 1 | — | 0080-elements-1.js |
| boxSelected | 2878 | 1 | — | 0080-elements-1.js |
| stepOver | 2880 | 1 | — | 0080-elements-1.js |
| insert | 2881 | 34 | — | 0080-elements-1.js |
| naturalKey | 2920 | 17 | — | 0080-elements-1.js |
| naturalMove | 2939 | 11 | — | 0080-elements-1.js |
| mlOn | 2958 | 1 | — | 0080-elements-1.js |
| mlSetup | 2969 | 31 | — | 0080-elements-1.js |
| mlTakeFocus | 3000 | 1 | — | 0080-elements-1.js |
| mlDrawn | 3002 | 1 | — | 0080-elements-1.js |
| mlFromField | 3006 | 22 | — | 0080-elements-1.js |
| mlPlain | 3028 | 5 | — | 0080-elements-1.js |
| mlChanged | 3035 | 9 | — | 0080-elements-1.js |
| mlText | 3044 | 1 | — | 0080-elements-1.js |
| mlKeyboard | 3045 | 2 | — | 0080-elements-1.js |
| mlWords | 3048 | 5 | — | 0080-elements-1.js |
| mlInsert | 3054 | 14 | — | 0080-elements-1.js |
| mlAction | 3069 | 8 | — | 0080-elements-1.js |
| action | 3077 | 89 | — | 0080-elements-1.js |
| toggleKeyboard | 3167 | 13 | kbdMinH, kbdW | 0080-elements-1.js |
| fitText | 3286 | 14 | — | 0080-elements-1.js |
| autosize | 3300 | 19 | — | 0080-elements-1.js |
| wrapScroll | 3322 | 7 | — | 0080-elements-1.js |
| wrapWidth | 3329 | 15 | — | 0080-elements-1.js |
| revealX | 3344 | 15 | — | 0080-elements-1.js |
| fitKeyTabs | 3367 | 20 | — | 0085-key-tabs-fit.js |
| lowScreen | 3402 | 1 | — | 0085-key-tabs-fit.js |
| fitLowKeys | 3403 | 19 | — | 0085-key-tabs-fit.js |
| KM_NAMES | 3439 | 1 | — | 0086-key-modes.js |
| kmParen | 3441 | 6 | — | 0086-key-modes.js |
| KM_KEYS | 3447 | 5 | — | 0086-key-modes.js |
| kmBuild | 3452 | 12 | — | 0086-key-modes.js |
| firstModes | 3465 | 5 | — | 0086-key-modes.js |
| kmTitle | 3470 | 1 | — | 0086-key-modes.js |
| kmChoose | 3471 | 5 | — | 0086-key-modes.js |
| kmSet | 3476 | 4 | — | 0086-key-modes.js |
| kmSync | 3481 | 23 | — | 0086-key-modes.js |
| kmLeave | 3505 | 1 | — | 0086-key-modes.js |
| focusExpr | 3506 | 11 | — | 0090-elements-2.js |
| normalizeJa | 3520 | 9 | — | 0090-elements-2.js |
| normalizeExpr | 3539 | 9 | — | 0090-elements-2.js |
| givenExpr | 3555 | 23 | — | 0090-elements-2.js |
| normalizeField | 3578 | 7 | — | 0090-elements-2.js |
| noteField | 3595 | 9 | — | 0090-elements-2.js |
| stepField | 3604 | 13 | — | 0090-elements-2.js |
| syncTyping | 3619 | 1 | — | 0090-elements-2.js |
| exprChanged | 3620 | 19 | livePending, previewTimer | 0090-elements-2.js |
| withoutOpenTo | 3641 | 1 | — | 0090-elements-2.js |
| asRead | 3642 | 1 | — | 0090-elements-2.js |
| treeProblem | 3644 | 23 | — | 0090-elements-2.js |
| isOpen | 3668 | 1 | — | 0090-elements-2.js |
| updateMathView | 3672 | 32 | — | 0090-elements-2.js |
| sameAsNotation | 3705 | 9 | — | 0090-elements-2.js |
| mathMarks | 3717 | 9 | — | 0090-elements-2.js |
| naturalSource | 3730 | 8 | — | 0090-elements-2.js |
| revealAt | 3738 | 10 | — | 0090-elements-2.js |
| revealIn | 3749 | 5 | — | 0090-elements-2.js |
| inputNotes | 3800 | 72 | — | 0090-elements-2.js |
| withNotes | 3874 | 10 | — | 0090-elements-2.js |
| previewFor | 3886 | 24 | — | 0090-elements-2.js |
| previewAnswer | 3911 | 9 | — | 0090-elements-2.js |
| previewRefs | 3923 | 9 | — | 0090-elements-2.js |
| stopPreview | 3934 | 1 | previewAgain | 0090-elements-2.js |
| runPreview | 3935 | 32 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 3974 | 17 | — | 0090-elements-2.js |
| resultOf | 3993 | 1 | — | 0090-elements-2.js |
| shownText | 3994 | 6 | — | 0090-elements-2.js |
| displayResult | 4000 | 7 | — | 0090-elements-2.js |
| copyResultText | 4009 | 5 | — | 0090-elements-2.js |
| latexOf | 4017 | 31 | — | 0090-elements-2.js |
| unitsTeX | 4051 | 20 | — | 0090-elements-2.js |
| ungroupText | 4073 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 4079 | 4 | — | 0090-elements-2.js |
| resultText | 4083 | 4 | — | 0090-elements-2.js |
| splitMatrices | 4094 | 40 | — | 0090-elements-2.js |
| supText | 4147 | 1 | — | 0090-elements-2.js |
| topApprox | 4149 | 13 | — | 0090-elements-2.js |
| answerWords | 4165 | 6 | — | 0090-elements-2.js |
| resultLines | 4172 | 7 | — | 0090-elements-2.js |
| hasUnits | 4180 | 1 | — | 0090-elements-2.js |
| noEndZeros | 4186 | 7 | — | 0090-elements-2.js |
| numberNodes | 4196 | 41 | — | 0090-elements-2.js |
| plainInto | 4238 | 14 | — | 0090-elements-2.js |
| groupText | 4258 | 14 | — | 0090-elements-2.js |
| mathWords | 4276 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 4340 | 8 | — | 0090-elements-2.js |
| mjRedraw | 4371 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 4408 | 7 | — | 0090-elements-2.js |
| showResult | 4415 | 20 | — | 0090-elements-2.js |
| showReply | 4435 | 1 | — | 0090-elements-2.js |
| fitLines | 4438 | 34 | — | 0090-elements-2.js |
| isMathWord | 4475 | 1 | — | 0090-elements-2.js |
| mathResult | 4478 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4689 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4690 | 6 | — | 0090-elements-2.js |
| argName | 4776 | 8 | — | 0090-elements-2.js |
| argNames | 4784 | 1 | — | 0090-elements-2.js |
| kindText | 4785 | 7 | — | 0090-elements-2.js |
| localMessage | 4794 | 16 | — | 0090-elements-2.js |
| sayable | 4818 | 1 | — | 0090-elements-2.js |
| POLE | 4819 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 4820 | 1 | — | 0090-elements-2.js |
| typedCall | 4822 | 4 | — | 0090-elements-2.js |
| TOO_LARGE | 4826 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 4837 | 1 | — | 0100-giac-1.js |
| casKind | 4841 | 4 | — | 0100-giac-1.js |
| lateReply | 4845 | 1 | — | 0100-giac-1.js |
| casUnsolved | 4847 | 10 | — | 0100-giac-1.js |
| typedDecimal | 4860 | 1 | — | 0100-giac-1.js |
| casApproxOnly | 4861 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 4871 | 7 | — | 0100-giac-1.js |
| casHint | 4879 | 13 | — | 0100-giac-1.js |
| casLoad | 4895 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 4899 | 9 | — | 0100-giac-1.js |
| casFailText | 4910 | 1 | — | 0100-giac-1.js |
| casPlain | 4917 | 1 | — | 0100-giac-1.js |
| casShownPlain | 4918 | 1 | — | 0100-giac-1.js |
| casPlainReply | 4923 | 6 | — | 0100-giac-1.js |
| casChecks | 4932 | 1 | — | 0100-giac-1.js |
| casSame | 4933 | 1 | — | 0100-giac-1.js |
| casClose | 4933 | 1 | — | 0100-giac-1.js |
| casBoolNum | 4934 | 1 | — | 0100-giac-1.js |
| casCheck | 4934 | 1 | — | 0100-giac-1.js |
| casPoleFail | 4941 | 26 | — | 0100-giac-1.js |
| casSidesFail | 4971 | 21 | — | 0100-giac-1.js |
| casAngled | 4997 | 1 | — | 0100-giac-1.js |
| giacPairExact | 5003 | 16 | — | 0100-giac-1.js |
| casSigned | 5022 | 9 | — | 0100-giac-1.js |
| casTry | 5032 | 142 | casUsed | 0100-giac-1.js |
| withGiac | 5180 | 21 | — | 0100-giac-1.js |
| undoneMessage | 5203 | 64 | — | 0100-giac-1.js |
| whyNone | 5268 | 6 | — | 0100-giac-1.js |
| topArgs | 5275 | 10 | — | 0100-giac-1.js |
| orderNote | 5287 | 3 | — | 0100-giac-1.js |
| INFINITE_SUM | 5290 | 1 | — | 0100-giac-1.js |
| engineForm | 5291 | 1 | — | 0100-giac-1.js |
| exactAgain | 5302 | 11 | — | 0100-giac-1.js |
| fixIntegral | 5313 | 32 | — | 0100-giac-1.js |
| QUANTITY | 5351 | 15 | — | 0100-giac-1.js |
| quantityName | 5366 | 1 | — | 0100-giac-1.js |
| dimText | 5368 | 12 | — | 0100-giac-1.js |
| mismatchNote | 5380 | 4 | — | 0100-giac-1.js |
| unitsNamed | 5390 | 11 | — | 0100-giac-1.js |
| targetOf | 5402 | 19 | — | 0100-giac-1.js |
| dimSum | 5422 | 1 | — | 0100-giac-1.js |
| powersOf | 5423 | 1 | — | 0100-giac-1.js |
| sourceOf | 5425 | 17 | — | 0100-giac-1.js |
| KIND_NAME | 5444 | 1 | — | 0100-giac-1.js |
| oneOfKinds | 5445 | 1 | — | 0100-giac-1.js |
| otherKind | 5446 | 1 | — | 0100-giac-1.js |
| nearKind | 5449 | 2 | — | 0100-giac-1.js |
| showUnitLine | 5501 | 25 | — | 0100-giac-1.js |
| showPreview | 5534 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 5546 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 5547 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 5548 | 39 | — | 0100-giac-1.js |
| inchHint | 5590 | 10 | — | 0100-giac-1.js |
| zeroPowIn | 5604 | 1 | — | 0100-giac-1.js |
| symbolNote | 5607 | 21 | — | 0100-giac-1.js |
| inNote | 5629 | 4 | — | 0100-giac-1.js |
| inchNote | 5633 | 10 | — | 0100-giac-1.js |
| cutMessage | 5644 | 6 | — | 0100-giac-1.js |
| fieldEnd | 5666 | 1 | — | 0100-giac-1.js |
| fieldStep | 5667 | 1 | — | 0100-giac-1.js |
| later | 5668 | 1 | — | 0100-giac-1.js |
| waits | 5669 | 1 | — | 0100-giac-1.js |
| commit | 5690 | 17 | committing, stopping | 0100-giac-1.js |
| unanswered | 5709 | 7 | — | 0100-giac-1.js |
| exactCame | 5719 | 3 | — | 0100-giac-1.js |
| commitWork | 5722 | 270 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 6007 | 1 | — | 0100-giac-1.js |
| keptStale | 6008 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 6012 | 1 | — | 0100-giac-1.js |
| flashRecorded | 6016 | 8 | flashTimer | 0100-giac-1.js |
| keptShow | 6026 | 12 | — | 0100-giac-1.js |
| keepLine | 6038 | 37 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 6079 | 20 | — | 0100-giac-1.js |
| releaseKept | 6101 | 31 | kept | 0100-giac-1.js |
| keptRoom | 6133 | 1 | — | 0100-giac-1.js |
| keptCut | 6140 | 50 | — | 0100-giac-1.js |
| keptStillNewest | 6191 | 5 | — | 0100-giac-1.js |
| refreshDefined | 6216 | 15 | defCount | 0100-giac-1.js |
| saveArgs | 6249 | 16 | — | 0100-giac-1.js |
| definitionKept | 6267 | 23 | — | 0100-giac-1.js |
| definitionMade | 6290 | 11 | — | 0100-giac-1.js |
| setInput | 6301 | 12 | — | 0100-giac-1.js |
| hasAns | 6319 | 1 | — | 0110-giac-2.js |
| ansResolved | 6320 | 14 | — | 0110-giac-2.js |
| nativeFailed | 6341 | 7 | — | 0110-giac-2.js |
| announce | 6373 | 7 | — | 0110-giac-2.js |
| formBoxes | 6406 | 1 | — | 0110-giac-2.js |
| cfRow | 6408 | 1 | — | 0110-giac-2.js |
| cfCol | 6409 | 1 | — | 0110-giac-2.js |
| cfOp | 6410 | 1 | — | 0110-giac-2.js |
| cfBig | 6411 | 1 | — | 0110-giac-2.js |
| cfT | 6412 | 1 | — | 0110-giac-2.js |
| cfLbl | 6413 | 1 | — | 0110-giac-2.js |
| textWidth | 6513 | 1 | — | 0110-giac-2.js |
| cfTeX | 6515 | 1 | — | 0110-giac-2.js |
| renderTeX | 6516 | 4 | — | 0110-giac-2.js |
| scanBox | 6524 | 11 | — | 0110-giac-2.js |
| boxText | 6536 | 5 | — | 0110-giac-2.js |
| asUnknown | 6544 | 5 | — | 0110-giac-2.js |
| formUnknown | 6552 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 6554 | 9 | — | 0110-giac-2.js |
| formVar | 6564 | 5 | — | 0110-giac-2.js |
| formValue | 6569 | 10 | — | 0110-giac-2.js |
| eqNames | 6580 | 4 | — | 0110-giac-2.js |
| countEq | 6584 | 1 | — | 0110-giac-2.js |
| formProblems | 6586 | 36 | — | 0110-giac-2.js |
| formMissing | 6623 | 9 | — | 0110-giac-2.js |
| openForm | 6633 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6756 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6818 | 24 | — | 0110-giac-2.js |
| matrixLayout | 6842 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 6892 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 6896 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 6931 | 7 | — | 0110-giac-2.js |
| showCellPos | 6938 | 5 | — | 0110-giac-2.js |
| matrixExpr | 6943 | 27 | — | 0110-giac-2.js |
| equationsLayout | 6972 | 10 | — | 0110-giac-2.js |
| saveEqCells | 6982 | 1 | — | 0110-giac-2.js |
| buildEquations | 6983 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 7017 | 2 | — | 0110-giac-2.js |
| removeEquation | 7019 | 10 | — | 0110-giac-2.js |
| eqVarNames | 7030 | 6 | — | 0110-giac-2.js |
| eqSide | 7037 | 5 | — | 0110-giac-2.js |
| solveExpr | 7042 | 13 | — | 0110-giac-2.js |
| matrixProblem | 7056 | 4 | — | 0110-giac-2.js |
| closeForm | 7060 | 11 | editTarget | 0110-giac-2.js |
| formNext | 7072 | 4 | — | 0110-giac-2.js |
| focusBox | 7079 | 8 | editTarget | 0110-giac-2.js |
| formMove | 7088 | 11 | — | 0110-giac-2.js |
| formEnter | 7102 | 17 | — | 0110-giac-2.js |
| formChanged | 7119 | 68 | — | 0110-giac-2.js |
| revealResult | 7191 | 14 | — | 0110-giac-2.js |
| formInsert | 7206 | 17 | — | 0110-giac-2.js |
| formCalculate | 7223 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 7256 | 8 | — | 0110-giac-2.js |
| formRestore | 7264 | 8 | — | 0110-giac-2.js |
| formRemember | 7273 | 19 | — | 0110-giac-2.js |
| keepDraft | 7295 | 5 | — | 0110-giac-2.js |
| updateFormBar | 7300 | 5 | — | 0110-giac-2.js |
| formStep | 7306 | 14 | — | 0110-giac-2.js |
| formClear | 7320 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 7331 | 23 | — | 0110-giac-2.js |
| matrixCells | 7355 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 7365 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 7378 | 8 | — | 0110-giac-2.js |
| tableIn | 7395 | 18 | — | 0110-giac-2.js |
| splitRow | 7413 | 1 | — | 0110-giac-2.js |
| pasteValue | 7429 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 7437 | 10 | — | 0110-giac-2.js |
| pastedValues | 7448 | 7 | — | 0110-giac-2.js |
| pastedCells | 7456 | 8 | — | 0110-giac-2.js |
| pasteText | 7466 | 6 | — | 0110-giac-2.js |
| clipApi | 7475 | 1 | — | 0110-giac-2.js |
| clipShow | 7478 | 4 | — | 0110-giac-2.js |
| clipLook | 7482 | 8 | — | 0110-giac-2.js |
| clipPaste | 7490 | 11 | — | 0110-giac-2.js |
| pasteChoice | 7503 | 62 | — | 0110-giac-2.js |
| pastedExpr | 7572 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 7581 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 7610 | 27 | — | 0110-giac-2.js |
| parseBlock | 7638 | 14 | — | 0110-giac-2.js |
| matrixPaste | 7652 | 21 | — | 0110-giac-2.js |
| formPaste | 7673 | 28 | — | 0110-giac-2.js |
| splitTop | 7703 | 11 | — | 0110-giac-2.js |
| formFromExpr | 7714 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 7757 | 9 | — | 0110-giac-2.js |
| hasX | 7772 | 1 | — | 0110-giac-2.js |
| r6 | 7773 | 1 | — | 0110-giac-2.js |
| eqVars | 7774 | 4 | — | 0110-giac-2.js |
| formGraphable | 7778 | 19 | — | 0110-giac-2.js |
| resultNumbers | 7798 | 12 | — | 0110-giac-2.js |
| around | 7810 | 1 | — | 0110-giac-2.js |
| pairText | 7811 | 1 | — | 0110-giac-2.js |
| formGraph | 7812 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 7896 | 11 | — | 0120-giac-3.js |
| plotSystem | 7908 | 15 | — | 0120-giac-3.js |
| matrixRows | 7934 | 15 | — | 0120-giac-3.js |
| graphRoute | 7949 | 39 | — | 0120-giac-3.js |
| graphOf | 7988 | 23 | — | 0120-giac-3.js |
| graphLabel | 8012 | 2 | — | 0120-giac-3.js |
| plottable | 8019 | 3 | — | 0120-giac-3.js |
| updateNextBox | 8028 | 1 | — | 0120-giac-3.js |
| beforeClose | 8030 | 4 | — | 0120-giac-3.js |
| selectBox | 8036 | 17 | — | 0120-giac-3.js |
| firstPart | 8055 | 1 | — | 0120-giac-3.js |
| referenceParts | 8069 | 1 | — | 0120-giac-3.js |
| referenceText | 8070 | 1 | — | 0120-giac-3.js |
| replaceRefs | 8071 | 1 | — | 0120-giac-3.js |
| lineRefs | 8073 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 8074 | 20 | — | 0120-giac-3.js |
| bareOfRefs | 8101 | 1 | — | 0120-giac-3.js |
| resolveRefs | 8123 | 1 | — | 0120-giac-3.js |
| asValue | 8126 | 1 | — | 0120-giac-3.js |
| refsPut | 8128 | 23 | — | 0120-giac-3.js |
| putAns | 8157 | 8 | — | 0120-giac-3.js |
| ansPutIn | 8168 | 1 | — | 0120-giac-3.js |
| isOwnName | 8179 | 1 | — | 0120-giac-3.js |
| ansApart | 8180 | 1 | — | 0120-giac-3.js |
| ansFixed | 8181 | 12 | — | 0120-giac-3.js |
| ansNot | 8193 | 4 | — | 0120-giac-3.js |
| expandHistRefs | 8207 | 1 | — | 0120-giac-3.js |
| hasConstant | 8240 | 4 | — | 0120-giac-3.js |
| rowValue | 8245 | 9 | — | 0120-giac-3.js |
| insertText | 8258 | 1 | — | 0120-giac-3.js |
| wrapValue | 8259 | 1 | — | 0120-giac-3.js |
| shownRoundNote | 8262 | 7 | — | 0120-giac-3.js |
| roundHowText | 8270 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 8276 | 1 | — | 0120-giac-3.js |
| approxDecimal | 8282 | 1 | — | 0120-giac-3.js |
| sureZeros | 8287 | 5 | — | 0120-giac-3.js |
| farFrom | 8293 | 8 | — | 0120-giac-3.js |
| halfUlp | 8302 | 1 | — | 0120-giac-3.js |
| keptValue | 8310 | 10 | — | 0120-giac-3.js |
| applyUnc | 8322 | 1 | — | 0120-giac-3.js |
| settlePM | 8327 | 1 | — | 0120-giac-3.js |
| settleUnc | 8332 | 23 | — | 0120-giac-3.js |
| pmRight | 8372 | 1 | — | 0120-giac-3.js |
| lossKind | 8373 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 8388 | 1 | — | 0120-giac-3.js |
| lossFound | 8392 | 18 | — | 0120-giac-3.js |
| settleLoss | 8412 | 35 | — | 0120-giac-3.js |
| lossPreview | 8449 | 6 | — | 0120-giac-3.js |
| decParts | 8457 | 1 | — | 0120-giac-3.js |
| sigDigits | 8459 | 1 | — | 0120-giac-3.js |
| roundSig | 8461 | 1 | — | 0120-giac-3.js |
| decAgree | 8463 | 1 | — | 0120-giac-3.js |
| curPrecision | 8465 | 1 | — | 0120-giac-3.js |
| ansPrecision | 8469 | 1 | — | 0120-giac-3.js |
| ansBack | 8485 | 10 | ansLater | 0120-giac-3.js |
| isSure | 8503 | 1 | — | 0120-giac-3.js |
| bigGet | 8509 | 1 | — | 0120-giac-3.js |
| forgetWorked | 8512 | 1 | — | 0120-giac-3.js |
| bigTried | 8513 | 1 | — | 0120-giac-3.js |
| hpGet | 8514 | 1 | — | 0120-giac-3.js |
| selUnc | 8518 | 5 | — | 0120-giac-3.js |
| lineUsable | 8524 | 1 | — | 0120-giac-3.js |
| refApprox | 8526 | 7 | — | 0120-giac-3.js |
| refineRefs | 8537 | 36 | — | 0120-giac-3.js |
| askExact | 8583 | 8 | — | 0120-giac-3.js |
| askValue | 8591 | 12 | — | 0120-giac-3.js |
| sameAsShown | 8605 | 23 | — | 0120-giac-3.js |
| knowSure | 8630 | 26 | — | 0120-giac-3.js |
| sureRefs | 8657 | 6 | — | 0120-giac-3.js |
| lineAgain | 8668 | 1 | — | 0120-giac-3.js |
| ungrouped | 8669 | 1 | — | 0120-giac-3.js |
| bigExact | 8670 | 28 | — | 0120-giac-3.js |
| endsWithValue | 8711 | 11 | — | 0120-giac-3.js |
| startsWithValue | 8723 | 6 | — | 0120-giac-3.js |
| isFunctionName | 8729 | 4 | — | 0120-giac-3.js |
| insertResult | 8734 | 37 | tapRef | 0120-giac-3.js |
| addTapMark | 8773 | 9 | — | 0120-giac-3.js |
| dropTapMark | 8782 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 8784 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 8790 | 1 | — | 0120-giac-3.js |
| paintTapMark | 8791 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 8799 | 1 | — | 0120-giac-3.js |
| renderHistory | 8807 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 8846 | 4 | — | 0120-giac-3.js |
| drawOlder | 8850 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 8865 | 1 | — | 0120-giac-3.js |
| prettyExpr | 8869 | 12 | — | 0120-giac-3.js |
| historyItem | 8882 | 61 | — | 0120-giac-3.js |
| fitResultBox | 8945 | 21 | — | 0120-giac-3.js |
| fitMatrices | 8971 | 16 | — | 0120-giac-3.js |
| oneItems | 8994 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 8995 | 1 | — | 0120-giac-3.js |
| oneLineMay | 8996 | 11 | — | 0120-giac-3.js |
| oneLines | 9007 | 14 | — | 0120-giac-3.js |
| edgeFade | 9023 | 6 | — | 0120-giac-3.js |
| fadeSel | 9033 | 1 | — | 0120-giac-3.js |
| fadesIn | 9034 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 9047 | 9 | — | 0120-giac-3.js |
| bindLongPress | 9059 | 27 | — | 0120-giac-3.js |
| placeNumbers | 9090 | 46 | numQ | 0120-giac-3.js |
| lineFsMax | 9142 | 1 | — | 0120-giac-3.js |
| lineFsApply | 9143 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 9151 | 34 | sheetResolve | 0120-giac-3.js |
| menuName | 9186 | 1 | — | 0120-giac-3.js |
| historyMenu | 9187 | 93 | — | 0120-giac-3.js |
| functionOfX | 9283 | 8 | — | 0120-giac-3.js |
| outerParens | 9292 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 9311 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 9370 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 9380 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 9390 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 9403 | 5 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 9408 | 11 | — | 0130-next-steps-and-details-1.js |
| formSays | 9420 | 1 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 9422 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 9435 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 9438 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 9458 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 9464 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 9465 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 9472 | 26 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 9502 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 9503 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 9507 | 18 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 9525 | 109 | — | 0130-next-steps-and-details-1.js |
| detailRows | 9643 | 41 | — | 0130-next-steps-and-details-1.js |
| openWhole | 9691 | 191 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 9882 | 61 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 9944 | 34 | — | 0130-next-steps-and-details-1.js |
| unitRows | 9979 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 10000 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 11114 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 11128 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 11131 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 11137 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 11138 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 11155 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 11159 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 11160 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 11172 | 8 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 11182 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 11244 | 38 | — | 0140-next-steps-and-details-2.js |
| openSteps | 11284 | 132 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 11417 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 11459 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 11466 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 11467 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 11479 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 11480 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 11481 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 11482 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 11488 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 11514 | 1 | — | 0150-a-line-of-the.js |
| toolLinePassed | 11528 | 7 | — | 0150-a-line-of-the.js |
| addToolLine | 11535 | 16 | histPinned | 0150-a-line-of-the.js |
| syncLiveRow | 11551 | 62 | — | 0150-a-line-of-the.js |
| liveCell | 11620 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 11662 | 7 | — | 0150-a-line-of-the.js |
| caretX | 11671 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 11680 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 11689 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 11699 | 14 | — | 0150-a-line-of-the.js |
| caretKept | 11715 | 7 | — | 0150-a-line-of-the.js |
| caretDown | 11723 | 5 | — | 0150-a-line-of-the.js |
| revealCaret | 11729 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 11745 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 11750 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 11762 | 1 | — | 0150-a-line-of-the.js |
| escRe | 11763 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 11765 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 11768 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 11774 | 9 | — | 0150-a-line-of-the.js |
| mayHide | 11787 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 11788 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 11790 | 6 | — | 0150-a-line-of-the.js |
| noAnsYet | 11797 | 4 | — | 0150-a-line-of-the.js |
| ansGone | 11815 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 11826 | 1 | — | 0150-a-line-of-the.js |
| editRefs | 11831 | 17 | — | 0150-a-line-of-the.js |
| ownAns | 11852 | 9 | — | 0150-a-line-of-the.js |
| heldFor | 11862 | 6 | — | 0150-a-line-of-the.js |
| memValue | 11872 | 6 | — | 0150-a-line-of-the.js |
| memPut | 11879 | 1 | — | 0150-a-line-of-the.js |
| snapEntry | 11887 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 11888 | 1 | — | 0150-a-line-of-the.js |
| usedBelow | 11937 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 11941 | 10 | — | 0150-a-line-of-the.js |
| recalcNamed | 11951 | 44 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 12000 | 14 | — | 0150-a-line-of-the.js |
| defAbove | 12018 | 1 | — | 0150-a-line-of-the.js |
| usedNames | 12019 | 1 | — | 0150-a-line-of-the.js |
| namesOf | 12020 | 1 | — | 0150-a-line-of-the.js |
| isFunction | 12021 | 1 | — | 0150-a-line-of-the.js |
| usedInDef | 12024 | 4 | — | 0150-a-line-of-the.js |
| namesAt | 12029 | 6 | — | 0150-a-line-of-the.js |
| namesPast | 12036 | 1 | — | 0150-a-line-of-the.js |
| giveLine | 12039 | 13 | — | 0150-a-line-of-the.js |
| giveNames | 12052 | 1 | — | 0150-a-line-of-the.js |
| namesBack | 12054 | 7 | — | 0150-a-line-of-the.js |
| editDependents | 12065 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 12073 | 25 | — | 0150-a-line-of-the.js |
| isAnsNow | 12101 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 12103 | 14 | — | 0150-a-line-of-the.js |
| redrawEntries | 12117 | 12 | — | 0150-a-line-of-the.js |
| revealHistLine | 12133 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 12167 | 11 | — | 0150-a-line-of-the.js |
| madeOf | 12181 | 6 | — | 0150-a-line-of-the.js |
| oneNumber | 12188 | 1 | — | 0150-a-line-of-the.js |
| readingNote | 12189 | 7 | — | 0150-a-line-of-the.js |
| heldHistEdit | 12201 | 5 | — | 0150-a-line-of-the.js |
| applyHistEdit | 12206 | 161 | histEdit | 0150-a-line-of-the.js |
| tapButton | 12368 | 6 | — | 0150-a-line-of-the.js |
| sheet | 12378 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 12396 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 12405 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 12426 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 12432 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 12453 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 12459 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 12469 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 12484 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 12516 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 12521 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 12560 | 15 | undoText | 0150-a-line-of-the.js |
| sheetName | 12590 | 4 | — | 0150-a-line-of-the.js |
| layers | 12594 | 17 | — | 0150-a-line-of-the.js |
| panel | 12613 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 12658 | 72 | — | 0150-a-line-of-the.js |
| fitTitle | 12733 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 12741 | 13 | — | 0150-a-line-of-the.js |
| recalcWithDigits | 12758 | 50 | — | 0150-a-line-of-the.js |
| openRates | 12809 | 27 | ratesTime | 0150-a-line-of-the.js |
| promptSheet | 12839 | 20 | sheetResolve | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 12866 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 12871 | 14 | — | 0160-examples.js |
| runStarter | 12885 | 6 | nextOpts | 0160-examples.js |
| inRadians | 12895 | 1 | — | 0160-examples.js |
| useExample | 13037 | 4 | — | 0160-examples.js |
| openExamples | 13041 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 13077 | 8 | — | 0170-catalogs.js |
| readCatalog | 13092 | 33 | — | 0170-catalogs.js |
| addPrefixed | 13147 | 8 | — | 0170-catalogs.js |
| addCurrencies | 13155 | 7 | — | 0170-catalogs.js |
| catName | 13203 | 1 | — | 0170-catalogs.js |
| openCatalog | 13365 | 68 | — | 0170-catalogs.js |
| localName | 13438 | 8 | — | 0170-catalogs.js |
| catalogRow | 13446 | 39 | — | 0170-catalogs.js |
| syntaxArgs | 13486 | 6 | — | 0170-catalogs.js |
| argSep | 13494 | 1 | — | 0170-catalogs.js |
| syntaxText | 13495 | 9 | — | 0170-catalogs.js |
| functionTemplate | 13506 | 4 | — | 0170-catalogs.js |
| useItem | 13510 | 5 | — | 0170-catalogs.js |
| unitText | 13553 | 5 | — | 0170-catalogs.js |
| loadSugData | 13558 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 13565 | 26 | sugData | 0170-catalogs.js |
| sugContext | 13593 | 16 | — | 0170-catalogs.js |
| lookupUnit | 13609 | 15 | — | 0170-catalogs.js |
| unitsIn | 13626 | 14 | — | 0170-catalogs.js |
| unitNote | 13640 | 1 | — | 0170-catalogs.js |
| conversionChips | 13677 | 13 | — | 0170-catalogs.js |
| nameChips | 13692 | 40 | — | 0170-catalogs.js |
| unitCategory | 13733 | 4 | — | 0170-catalogs.js |
| showSuggest | 13737 | 11 | — | 0170-catalogs.js |
| applySuggest | 13749 | 22 | — | 0170-catalogs.js |
| ARG_WORDS | 13776 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 13818 | 62 | — | 0170-catalogs.js |
| argContext | 13886 | 18 | — | 0170-catalogs.js |
| updateArgHint | 13904 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 13941 | 16 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 13973 | 1 | — | 0180-plot.js |
| topParts | 13975 | 12 | — | 0180-plot.js |
| topEquals | 13988 | 9 | — | 0180-plot.js |
| polarText | 13998 | 1 | — | 0180-plot.js |
| lineItems | 14000 | 28 | — | 0180-plot.js |
| equal2dKey | 14032 | 1 | — | 0180-plot.js |
| equal2dFor | 14033 | 9 | — | 0180-plot.js |
| plotItems | 14042 | 7 | — | 0180-plot.js |
| itemDefines | 14052 | 1 | — | 0180-plot.js |
| boxKind | 14067 | 1 | — | 0180-plot.js |
| tRange | 14069 | 1 | — | 0180-plot.js |
| sampleCurve | 14071 | 28 | — | 0180-plot.js |
| marchCells | 14101 | 48 | — | 0180-plot.js |
| gridAxis | 14149 | 1 | — | 0180-plot.js |
| computeImplicit | 14151 | 50 | — | 0180-plot.js |
| implicitWindow | 14202 | 8 | — | 0180-plot.js |
| shownExpr | 14213 | 1 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 14225 | 1 | — | 0190-sliders.js |
| fkLetters | 14228 | 4 | — | 0190-sliders.js |
| sliderLetters | 14232 | 10 | — | 0190-sliders.js |
| withSliders | 14243 | 4 | — | 0190-sliders.js |
| sliderOf | 14250 | 9 | — | 0190-sliders.js |
| sliderSet | 14259 | 5 | — | 0190-sliders.js |
| sliderValues | 14264 | 5 | — | 0190-sliders.js |
| sliderShown | 14269 | 1 | — | 0190-sliders.js |
| sliderBox | 14272 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 14400 | 22 | — | 0190-sliders.js |
| sliderGif | 14424 | 39 | — | 0190-sliders.js |
| frameWithBand | 14464 | 12 | — | 0190-sliders.js |
| closedCurve | 14478 | 6 | — | 0190-sliders.js |
| selfCrossings | 14490 | 35 | — | 0190-sliders.js |
| crossesItself | 14525 | 40 | — | 0190-sliders.js |
| polarCover | 14574 | 42 | — | 0190-sliders.js |
| overlapShare | 14616 | 38 | — | 0190-sliders.js |
| polarAreaParts | 14656 | 31 | — | 0190-sliders.js |
| curvesBoxOf | 14687 | 1 | — | 0190-sliders.js |
| curveValue | 14688 | 21 | — | 0190-sliders.js |
| curveToolsChanged | 14709 | 23 | — | 0190-sliders.js |
| computeCurves | 14732 | 12 | — | 0190-sliders.js |
| curvesBox | 14745 | 8 | — | 0190-sliders.js |
| drawCurves | 14753 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 14773 | 10 | — | 0190-sliders.js |
| openPlot | 14783 | 213 | — | 0190-sliders.js |
| openPlotWith | 15004 | 30 | — | 0190-sliders.js |
| askEngine | 15039 | 4 | — | 0190-sliders.js |
| askNumber | 15048 | 4 | — | 0190-sliders.js |
| askText | 15054 | 1 | — | 0190-sliders.js |
| withoutC | 15058 | 8 | — | 0190-sliders.js |
| applyPending | 15067 | 45 | — | 0190-sliders.js |
| compute | 15112 | 98 | — | 0190-sliders.js |
| autoView | 15210 | 50 | — | 0190-sliders.js |
| ctlRoom | 15261 | 4 | — | 0190-sliders.js |
| withoutRoom | 15266 | 5 | — | 0190-sliders.js |
| gifRoom | 15272 | 5 | — | 0190-sliders.js |
| niceStep | 15277 | 6 | — | 0190-sliders.js |
| fmt | 15284 | 7 | — | 0190-sliders.js |
| gridValues | 15293 | 8 | — | 0190-sliders.js |
| viewOk | 15302 | 4 | — | 0190-sliders.js |
| draw | 15306 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 15417 | 27 | — | 0190-sliders.js |
| shortValue | 15446 | 10 | — | 0190-sliders.js |
| zoom | 15456 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 15487 | 134 | — | 0190-sliders.js |
| showPoint | 15621 | 22 | — | 0190-sliders.js |
| setItems | 15644 | 29 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 15676 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 15724 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 15725 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 15730 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 15746 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 15750 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 15751 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 15766 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 15795 | 10 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 15809 | 21 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 15834 | 52 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 15896 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 15901 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 15902 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 15904 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 15908 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 15919 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 15930 | 5 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 15940 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 15966 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 15984 | 22 | — | 0210-integrals-for-lengths-areas.js |
| halved | 16008 | 10 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 16020 | 8 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 16029 | 1 | — | 0210-integrals-for-lengths-areas.js |
| nothing | 16032 | 1 | — | 0210-integrals-for-lengths-areas.js |
| trusted | 16034 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 16042 | 14 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 16062 | 22 | — | 0210-integrals-for-lengths-areas.js |
| simpsonTurn | 16085 | 8 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 16093 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 16095 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 16109 | 26 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 16135 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 16137 | 5 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 16143 | 15 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 16158 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 16166 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 16168 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 16188 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 16211 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 16217 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 16224 | 19 | — | 0220-only-where-the-functions.js |
| realIntervals | 16246 | 30 | — | 0220-only-where-the-functions.js |
| fineSamples | 16277 | 4 | — | 0220-only-where-the-functions.js |
| endSamples | 16283 | 6 | — | 0220-only-where-the-functions.js |
| breakIn | 16293 | 31 | — | 0220-only-where-the-functions.js |
| breaksOf | 16325 | 19 | — | 0220-only-where-the-functions.js |
| valuesAt | 16345 | 1 | — | 0220-only-where-the-functions.js |
| smoothAt | 16347 | 9 | — | 0220-only-where-the-functions.js |
| cornerIn | 16357 | 16 | — | 0220-only-where-the-functions.js |
| topIn | 16375 | 7 | — | 0220-only-where-the-functions.js |
| partsAt | 16383 | 5 | — | 0220-only-where-the-functions.js |
| zerosTouched | 16390 | 14 | — | 0220-only-where-the-functions.js |
| intersectParts | 16407 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 16419 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 16432 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 16434 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 16439 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 16445 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 16446 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 16448 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 16449 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 16456 | 8 | — | 0220-only-where-the-functions.js |
| curveRange | 16466 | 6 | — | 0220-only-where-the-functions.js |
| curveOwn | 16474 | 50 | — | 0220-only-where-the-functions.js |
| arcByValues | 16526 | 4 | — | 0220-only-where-the-functions.js |
| roughly | 16531 | 7 | — | 0220-only-where-the-functions.js |
| integralInPieces | 16539 | 12 | — | 0220-only-where-the-functions.js |
| curveLength | 16554 | 29 | — | 0220-only-where-the-functions.js |
| computeLength | 16586 | 63 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 16655 | 65 | — | 0230-area.js |
| syncAreaBox | 16721 | 8 | — | 0230-area.js |
| setAreaOpen | 16731 | 11 | — | 0230-area.js |
| revToggled | 16744 | 11 | — | 0230-area.js |
| revFailed | 16763 | 6 | — | 0230-area.js |
| revLit | 16769 | 1 | — | 0230-area.js |
| revTo3d | 16770 | 25 | — | 0230-area.js |
| revHint | 16797 | 13 | — | 0230-area.js |
| revReady | 16812 | 7 | — | 0230-area.js |
| buildShapes | 16823 | 27 | — | 0230-area.js |
| buildShapes2d | 16850 | 1 | — | 0230-area.js |
| drawShape2d | 16853 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 16865 | 23 | — | 0230-area.js |
| areaG | 16888 | 1 | — | 0230-area.js |
| areaTyped | 16892 | 1 | — | 0230-area.js |
| areaPairChanged | 16893 | 69 | — | 0230-area.js |
| areaEdgeMoved | 16965 | 16 | — | 0230-area.js |
| findCrossings | 16985 | 44 | — | 0230-area.js |
| crossingsOver | 17032 | 12 | — | 0230-area.js |
| niceNumber | 17046 | 14 | — | 0230-area.js |
| short | 17060 | 1 | — | 0230-area.js |
| splitRoots | 17062 | 8 | — | 0230-area.js |
| computeArea | 17073 | 12 | — | 0230-area.js |
| areaNotDrawn | 17086 | 10 | — | 0230-area.js |
| areaKey | 17097 | 4 | — | 0230-area.js |
| showAreaMode | 17101 | 7 | — | 0230-area.js |
| setAreaMode | 17108 | 11 | — | 0230-area.js |
| revealArea | 17120 | 9 | — | 0230-area.js |
| computeAreaOnly | 17130 | 95 | — | 0230-area.js |
| seriesY | 17227 | 11 | — | 0230-area.js |
| drawArea | 17238 | 88 | — | 0230-area.js |
| fmtK | 17327 | 5 | — | 0230-area.js |
| revState | 17333 | 4 | — | 0230-area.js |
| revUndoable | 17337 | 12 | — | 0230-area.js |
| revRestore | 17349 | 7 | — | 0230-area.js |
| revOpen | 17357 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 17376 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 17377 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 17379 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 17384 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 17396 | 1 | — | 0240-solids-of-revolution.js |
| revInside | 17399 | 11 | — | 0240-solids-of-revolution.js |
| revSolve | 17412 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 17427 | 48 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 17476 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 17483 | 5 | — | 0240-solids-of-revolution.js |
| poleEndless | 17490 | 8 | — | 0240-solids-of-revolution.js |
| revIntegral | 17501 | 21 | — | 0240-solids-of-revolution.js |
| areaByPieces | 17524 | 20 | — | 0240-solids-of-revolution.js |
| areaAgrees | 17545 | 12 | — | 0240-solids-of-revolution.js |
| revConst | 17559 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 17569 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 17573 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 17628 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 17630 | 145 | — | 0240-solids-of-revolution.js |
| revSymmetric | 17776 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 17803 | 88 | — | 0240-solids-of-revolution.js |
| buildRevolution | 17894 | 143 | — | 0240-solids-of-revolution.js |
| revPappus | 18040 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 18072 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 18085 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 18101 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 18102 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 18104 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 18116 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 18129 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 18136 | 4 | — | 0240-solids-of-revolution.js |
| radText | 18140 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 18151 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 18357 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 18374 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 18540 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 18558 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 18561 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 18585 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 18605 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 18612 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 18637 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 18650 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 18716 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 18829 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 18864 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 18877 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 18907 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 18929 | 1 | — | 0260-volume.js |
| shapeTo3d | 18931 | 7 | — | 0260-volume.js |
| buildVolume3d | 18938 | 146 | — | 0260-volume.js |
| volumeAuto | 19086 | 10 | — | 0260-volume.js |
| volumeAndSurface | 19098 | 7 | — | 0260-volume.js |
| drawSphere | 19107 | 26 | — | 0260-volume.js |
| clearVolume | 19134 | 8 | — | 0260-volume.js |
| setVolumeShade | 19144 | 15 | — | 0260-volume.js |
| solidNow | 19167 | 7 | — | 0260-volume.js |
| showSolidValues | 19174 | 17 | — | 0260-volume.js |
| solidRefresh | 19192 | 4 | — | 0260-volume.js |
| closeVolumeBox | 19197 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 19204 | 30 | — | 0260-volume.js |
| volumeSetup | 19235 | 10 | — | 0260-volume.js |
| realRegion | 19255 | 10 | — | 0260-volume.js |
| findRealRegion | 19265 | 58 | — | 0260-volume.js |
| signChanges | 19324 | 9 | — | 0260-volume.js |
| polar | 19333 | 1 | — | 0260-volume.js |
| regionExpr | 19336 | 6 | — | 0260-volume.js |
| regionNumeric | 19344 | 10 | — | 0260-volume.js |
| regionDigits | 19355 | 1 | — | 0260-volume.js |
| regionExact | 19361 | 1 | — | 0260-volume.js |
| regionIntegral | 19364 | 8 | — | 0260-volume.js |
| aboutValue | 19373 | 1 | — | 0260-volume.js |
| computeVolume | 19376 | 32 | — | 0260-volume.js |
| encOffer | 19411 | 9 | — | 0260-volume.js |
| computeSurface | 19422 | 71 | — | 0260-volume.js |
| encD | 19516 | 1 | — | 0260-volume.js |
| encGrid | 19518 | 5 | — | 0260-volume.js |
| encParts | 19524 | 22 | — | 0260-volume.js |
| encEdge | 19548 | 14 | — | 0260-volume.js |
| nearSimples | 19563 | 12 | — | 0260-volume.js |
| nearSimple | 19575 | 1 | — | 0260-volume.js |
| shiftSq | 19577 | 1 | — | 0260-volume.js |
| encValues | 19579 | 1 | — | 0260-volume.js |
| encRound | 19581 | 39 | — | 0260-volume.js |
| encRect | 19622 | 33 | — | 0260-volume.js |
| encSum | 19657 | 28 | — | 0260-volume.js |
| encNumeric | 19687 | 6 | — | 0260-volume.js |
| encText | 19694 | 12 | — | 0260-volume.js |
| encExpr | 19708 | 13 | — | 0260-volume.js |
| encIntegral | 19723 | 20 | — | 0260-volume.js |
| encRegion | 19746 | 34 | — | 0260-volume.js |
| computeEnclosed | 19781 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 19871 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 19872 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 19885 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 19897 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 19918 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 19920 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 20020 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 20093 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 20110 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 20110 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 20112 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 20120 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 20135 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 20143 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 20149 | 33 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 20184 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 20194 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 20206 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 20290 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 20296 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 20305 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 20384 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 20386 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 20395 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 20420 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 20451 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 20517 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 20537 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 20550 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 20561 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 20562 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 20568 | 1 | — | 0280-samples-for-the-graphs.js |
| lifeNum | 20626 | 1 | — | 0280-samples-for-the-graphs.js |
| bigCash | 20627 | 1 | — | 0280-samples-for-the-graphs.js |
| smallCash | 20627 | 1 | — | 0280-samples-for-the-graphs.js |
| saved | 20628 | 1 | — | 0280-samples-for-the-graphs.js |
| monthly | 20629 | 1 | — | 0280-samples-for-the-graphs.js |
| braked | 20630 | 1 | — | 0280-samples-for-the-graphs.js |
| dayHours | 20631 | 1 | — | 0280-samples-for-the-graphs.js |
| graphCards | 20668 | 13 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 20682 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 20683 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 20689 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 20713 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 20722 | 22 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 20757 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 20764 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 20767 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 20774 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 20792 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 20799 | 18 | — | 0290-3d-plot-1.js |
| keptLines | 20827 | 6 | — | 0290-3d-plot-1.js |
| viridis | 20834 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 20839 | 1 | — | 0290-3d-plot-1.js |
| build3d | 20840 | 189 | — | 0290-3d-plot-1.js |
| zRange3d | 21030 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 21043 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 21093 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 21101 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 21117 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 21151 | 16 | — | 0290-3d-plot-1.js |
| realHost | 21169 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 21170 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 21177 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 21183 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 21195 | 5 | — | 0290-3d-plot-1.js |
| openReal | 21200 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 21215 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 21234 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 21255 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 21305 | 10 | — | 0290-3d-plot-1.js |
| labText | 21316 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 21319 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 21320 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 21331 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 21346 | 4 | — | 0290-3d-plot-1.js |
| startFill | 21351 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 21370 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 21385 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 21414 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 21416 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 21418 | 1 | — | 0290-3d-plot-1.js |
| digits | 21420 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 21430 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 21434 | 5 | — | 0290-3d-plot-1.js |
| digRound | 21441 | 29 | — | 0290-3d-plot-1.js |
| digText | 21471 | 8 | — | 0290-3d-plot-1.js |
| digPic | 21480 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 21482 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 21484 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 21488 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 21500 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 21580 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 21589 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 21605 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 21612 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 21785 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 21812 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 21841 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 21862 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 21874 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 21887 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 21900 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 21958 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 21961 | 12 | — | 0290-3d-plot-1.js |
| specRims | 21990 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 22068 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 22099 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 22140 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 22185 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 22192 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 22198 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 22207 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 22212 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 22218 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 22219 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 22220 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 22224 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 22225 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 22226 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 22234 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 22286 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 22310 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 22367 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 22397 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 22430 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 22454 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 22461 | 58 | — | 0300-3d-plot-2.js |
| smoothStep | 22520 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 22527 | 177 | — | 0300-3d-plot-2.js |
| matLook | 22738 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 22757 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 22800 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 22803 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 22804 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 22806 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 22810 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 22816 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 22931 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 22980 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 23000 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 23135 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 23148 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 23205 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 23326 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 23491 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 23534 | 196 | EXPT | 0310-3d-plot-3.js |
| startGrow | 23735 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 23756 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 23758 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 23769 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 23788 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 23819 | 1 | — | 0310-3d-plot-3.js |
| pp | 23821 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 23824 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 23831 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 23841 | 5 | — | 0310-3d-plot-3.js |
| earClip | 23848 | 32 | — | 0310-3d-plot-3.js |
| revolve | 23886 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 23926 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 23934 | 5 | — | 0310-3d-plot-3.js |
| extrude | 23941 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 23971 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 23973 | 5 | — | 0310-3d-plot-3.js |
| headPts | 23980 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 23997 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 24011 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 24086 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 24201 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 24271 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 24300 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 24353 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 24378 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 24437 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 24449 | 251 | — | 0310-3d-plot-3.js |
| modelData | 24701 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 24705 | 786 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 25492 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 25505 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 25526 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 25557 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 25777 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 25778 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 25780 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 25789 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 25790 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 25792 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 25795 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 25796 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 25802 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 25813 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 25814 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 25827 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 25860 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 25874 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 25894 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 25917 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 25941 | 17 | — | 0330-shapes-area-length-volume.js |
| carlsonG | 25961 | 16 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 25978 | 4 | — | 0330-shapes-area-length-volume.js |
| geoNumber | 25983 | 4 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 25989 | 12 | — | 0330-shapes-area-length-volume.js |
| ellipsePerimeterNum | 26003 | 1 | — | 0330-shapes-area-length-volume.js |
| thinEllipse | 26004 | 10 | — | 0330-shapes-area-length-volume.js |
| tankTop | 26021 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 26047 | 11 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 26061 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 26085 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 26098 | 24 | — | 0330-shapes-area-length-volume.js |
| openShapes | 26125 | 533 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 26668 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 26674 | 1 | — | 0340-solid-from-a-profile.js |
| pfRises | 26678 | 1 | — | 0340-solid-from-a-profile.js |
| pfDec | 26679 | 1 | — | 0340-solid-from-a-profile.js |
| pfFrom | 26680 | 5 | — | 0340-solid-from-a-profile.js |
| pfPoints | 26686 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 26705 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 26763 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 26767 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 26773 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 26781 | 13 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 26794 | 202 | — | 0340-solid-from-a-profile.js |
| openStlSheet | 26999 | 50 | sheetResolve | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 27056 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 27059 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 27062 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 27063 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 27064 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 27090 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 27097 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 27109 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 27118 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 27138 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 27161 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 27167 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 27171 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 27190 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 27228 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 27272 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 27306 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 27308 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 27309 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 27315 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 27317 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 27329 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 27342 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 27354 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 27365 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 27384 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 27397 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 27419 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 27426 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 27438 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 27443 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 27488 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 27516 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 27531 | 35 | — | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 27579 | 247 | — | 0370-volume-from-measured-values.js |
| showSphere | 27827 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 27852 | 14 | — | 0380-user-definitions.js |
| noteNames | 27867 | 10 | — | 0380-user-definitions.js |
| saveDefinition | 27886 | 8 | — | 0380-user-definitions.js |
| noArgument | 27895 | 1 | — | 0380-user-definitions.js |
| savedForm | 27897 | 5 | — | 0380-user-definitions.js |
| defineAgain | 27902 | 30 | — | 0380-user-definitions.js |
| renameDef | 27936 | 9 | — | 0380-user-definitions.js |
| keepSaved | 27947 | 5 | — | 0380-user-definitions.js |
| defsNow | 27985 | 4 | — | 0380-user-definitions.js |
| definitionBack | 27991 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 28007 | 1 | — | 0380-user-definitions.js |
| openDefs | 28008 | 154 | — | 0380-user-definitions.js |
| updateVarsBtn | 28163 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 28171 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 28190 | 9 | — | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 28218 | 1 | — | 0400-history-search-selection.js |
| foundLines | 28228 | 1 | — | 0400-history-search-selection.js |
| selectFound | 28229 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 28238 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 28249 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 28259 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 28303 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 28324 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 28336 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 28349 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 28362 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 28363 | 28 | — | 0400-history-search-selection.js |
| selKey | 28396 | 1 | — | 0400-history-search-selection.js |
| selJudge | 28397 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 28421 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 28446 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 28454 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 28483 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 28491 | 12 | — | 0400-history-search-selection.js |
| selMore | 28503 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 28576 | 5 | — | 0400-history-search-selection.js |
| copySelected | 28581 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 28593 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 28594 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 28610 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 28619 | 24 | — | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 28649 | 12 | — | 0410-memory-keys.js |
| memDecimal | 28663 | 7 | — | 0410-memory-keys.js |
| showMemory | 28670 | 10 | — | 0410-memory-keys.js |
| memOp | 28686 | 18 | memory | 0410-memory-keys.js |
| unitNow | 28705 | 1 | — | 0410-memory-keys.js |
| memRecall | 28714 | 3 | — | 0410-memory-keys.js |
| memAdd | 28719 | 28 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS_231 | 28789 | 14 | — | 0420-what-is-new.js |
| NEWS_23 | 28803 | 17 | — | 0420-what-is-new.js |
| NEWS_221 | 28820 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 28825 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 28842 | 9 | — | 0420-what-is-new.js |
| newsOlder | 28852 | 5 | — | 0420-what-is-new.js |
| CARDS | 28859 | 7 | — | 0420-what-is-new.js |
| tryTextbook | 28867 | 5 | — | 0420-what-is-new.js |
| closeNews | 28874 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 28875 | 29 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 28919 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 28942 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 28943 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 28946 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 28957 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 28959 | 4 | — | 0430-display-digits-per-screen.js |
| deviceRegion | 28987 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 28993 | 7 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 29001 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 29006 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 29015 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 29065 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 29067 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 29083 | 6 | — | 0430-display-digits-per-screen.js |
| ruleDigits | 29093 | 7 | — | 0430-display-digits-per-screen.js |
| digitsMark | 29103 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| leastWhy | 29111 | 1 | — | 0430-display-digits-per-screen.js |
| fmtDigits | 29113 | 13 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 29134 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 29156 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 29174 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 29183 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 29200 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 29203 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 29209 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 29218 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 29228 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 29239 | 22 | — | 0430-display-digits-per-screen.js |
| roundedResult | 29264 | 4 | — | 0430-display-digits-per-screen.js |
| roundedSigns | 29268 | 5 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 29275 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 29296 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 29297 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 29311 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 29317 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 29323 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 29338 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 29442 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 29449 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 29477 | 4 | — | 0440-everyday-calculations.js |
| readBox | 29483 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 29492 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 29499 | 4 | — | 0440-everyday-calculations.js |
| monthsOf | 29506 | 1 | — | 0440-everyday-calculations.js |
| decOf | 29512 | 3 | — | 0440-everyday-calculations.js |
| decShown | 29517 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 29522 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 29523 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 29524 | 7 | — | 0440-everyday-calculations.js |
| numBox | 29533 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 29538 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 29549 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 29556 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 29580 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 29583 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 29600 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 29631 | 1 | — | 0440-everyday-calculations.js |
| taxRates | 29641 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 29646 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 29649 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 29652 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 29656 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 29667 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 29686 | 220 | — | 0440-everyday-calculations.js |
| showTable | 29908 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 29925 | 1 | — | 0440-everyday-calculations.js |
| csvText | 29927 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 29935 | 3 | — | 0440-everyday-calculations.js |
| linesOfCsv | 29939 | 7 | — | 0440-everyday-calculations.js |
| csvKeys | 29946 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 29955 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 29962 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 29969 | 14 | — | 0440-everyday-calculations.js |
| ROUNDING | 29992 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 29993 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 29997 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 30009 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 30023 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 30085 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 30118 | 79 | — | 0440-everyday-calculations.js |
| splitExact | 30205 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 30218 | 32 | — | 0440-everyday-calculations.js |
| fxOf | 30255 | 1 | — | 0440-everyday-calculations.js |
| fxMul | 30257 | 1 | — | 0440-everyday-calculations.js |
| fxPow | 30259 | 1 | — | 0440-everyday-calculations.js |
| fxRoot12 | 30262 | 6 | — | 0440-everyday-calculations.js |
| bigMoney | 30269 | 1 | — | 0440-everyday-calculations.js |
| grown | 30272 | 1 | — | 0440-everyday-calculations.js |
| openLoanTool | 30274 | 76 | — | 0440-everyday-calculations.js |
| yearLabel | 30353 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 30355 | 33 | — | 0440-everyday-calculations.js |
| investLine | 30394 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 30401 | 1 | — | 0445-everyday-calculations-2.js |
| money | 30403 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 30404 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 30406 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 30406 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 30408 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 30410 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 30413 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 30417 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 30417 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 30419 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 30420 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 30421 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 30423 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 30425 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 30438 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 30442 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 30443 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 30447 | 57 | — | 0445-everyday-calculations-2.js |
| buyLine | 30506 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 30516 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 30526 | 92 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 30624 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 30698 | 47 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 30747 | 76 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 30824 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 30868 | 10 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 30878 | 56 | — | 0445-everyday-calculations-2.js |
| eraOf | 30938 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 30945 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 30947 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 30967 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 30968 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 30969 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 30971 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 30974 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 30975 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 31021 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 31036 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 31040 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 31046 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 31052 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| CONV_KINDS | 31099 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 31115 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 31117 | 5 | — | 0460-statistics-1.js |
| statNum | 31123 | 12 | — | 0460-statistics-1.js |
| statNumAll | 31138 | 5 | — | 0460-statistics-1.js |
| statVal | 31147 | 4 | — | 0460-statistics-1.js |
| statPlain | 31159 | 3 | — | 0460-statistics-1.js |
| statTextTo | 31170 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 31182 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 31194 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 31207 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 31214 | 4 | — | 0460-statistics-1.js |
| statMedian | 31224 | 1 | — | 0460-statistics-1.js |
| statSum | 31228 | 5 | — | 0460-statistics-1.js |
| statOne | 31234 | 17 | — | 0460-statistics-1.js |
| allSame | 31254 | 1 | — | 0460-statistics-1.js |
| statLine | 31257 | 17 | — | 0460-statistics-1.js |
| statR2 | 31276 | 10 | — | 0460-statistics-1.js |
| statModels | 31287 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 31404 | 5 | — | 0460-statistics-1.js |
| noteAmount | 31418 | 1 | — | 0460-statistics-1.js |
| notePut | 31419 | 1 | — | 0460-statistics-1.js |
| noteSum | 31420 | 1 | — | 0460-statistics-1.js |
| cellPut | 31423 | 1 | — | 0460-statistics-1.js |
| cellSum | 31424 | 1 | — | 0460-statistics-1.js |
| noteExpand | 31425 | 21 | — | 0460-statistics-1.js |
| slipKey | 31474 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 31476 | 155 | — | 0460-statistics-1.js |
| importDecode | 31648 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 31666 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 31687 | 7 | — | 0460-statistics-1.js |
| importParse | 31695 | 33 | — | 0460-statistics-1.js |
| importFailText | 31728 | 12 | — | 0460-statistics-1.js |
| messageSheet | 31742 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 31757 | 74 | statImport | 0460-statistics-1.js |
| openImportFile | 31833 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 31857 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 31863 | 2 | — | 0460-statistics-1.js |
| noteWord | 31867 | 1 | — | 0460-statistics-1.js |
| noteUses | 31869 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 31883 | 685 | statImport | 0460-statistics-1.js |
| statLgamma | 32573 | 9 | — | 0470-statistics-2.js |
| DISTS | 32583 | 7 | — | 0470-statistics-2.js |
| distCheck | 32592 | 7 | — | 0470-statistics-2.js |
| distPdf | 32600 | 14 | — | 0470-statistics-2.js |
| distMoments | 32635 | 7 | — | 0470-statistics-2.js |
| distRange | 32642 | 8 | — | 0470-statistics-2.js |
| distExpr | 32656 | 14 | — | 0470-statistics-2.js |
| chisqQuantile | 32671 | 12 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 32691 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 32734 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 32762 | 15 | — | 0470-statistics-2.js |
| niceTicks | 32778 | 8 | — | 0470-statistics-2.js |
| tickNum | 32786 | 1 | — | 0470-statistics-2.js |
| binStep | 32790 | 10 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 32801 | 1 | — | 0470-statistics-2.js |
| fitLocked | 32803 | 1 | — | 0470-statistics-2.js |
| statsNow | 32809 | 1 | — | 0470-statistics-2.js |
| statsWith | 32816 | 7 | — | 0470-statistics-2.js |
| statOneDec | 32828 | 20 | — | 0470-statistics-2.js |
| statSqrt | 32851 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 32865 | 750 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| fuelAsk | 33619 | 4 | — | 0470-statistics-2.js |
| fuelQuot | 33625 | 5 | — | 0470-statistics-2.js |
| unitKind | 33640 | 1 | — | 0470-statistics-2.js |
| convUnits | 33643 | 1 | — | 0470-statistics-2.js |
| unitShort | 33645 | 1 | — | 0470-statistics-2.js |
| unitName | 33647 | 1 | — | 0470-statistics-2.js |
| unitMeasures | 33649 | 1 | — | 0470-statistics-2.js |
| unitKindName | 33650 | 1 | — | 0470-statistics-2.js |
| unitGroup | 33652 | 1 | — | 0470-statistics-2.js |
| unitBeside | 33654 | 4 | — | 0470-statistics-2.js |
| plainText | 33664 | 1 | — | 0470-statistics-2.js |
| currencyPlaces | 33666 | 6 | — | 0470-statistics-2.js |
| currencySign | 33673 | 6 | — | 0470-statistics-2.js |
| unitFlag | 33680 | 1 | — | 0470-statistics-2.js |
| usualUnits | 33682 | 2 | — | 0470-statistics-2.js |
| lastUnits | 33685 | 1 | — | 0470-statistics-2.js |
| unitParts | 33687 | 12 | — | 0470-statistics-2.js |
| unitWords | 33700 | 1 | — | 0470-statistics-2.js |
| unitFind | 33702 | 21 | — | 0470-statistics-2.js |
| pickUnit | 33724 | 33 | — | 0470-statistics-2.js |
| openConverter | 33759 | 5 | — | 0470-statistics-2.js |
| convertPane | 33771 | 6 | — | 0470-statistics-2.js |
| buildConverter | 33778 | 256 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 34240 | 1 | — | 0480-tools-1.js |
| toolMatches | 34241 | 6 | — | 0480-tools-1.js |
| toolTexts | 34252 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 34265 | 1 | — | 0480-tools-1.js |
| loadIT0 | 34274 | 4 | — | 0480-tools-1.js |
| toolMoment | 34283 | 1 | — | 0480-tools-1.js |
| toolCopy | 34284 | 1 | — | 0480-tools-1.js |
| toolKeep | 34285 | 1 | — | 0480-tools-1.js |
| toolMemo | 34287 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 34288 | 1 | — | 0480-tools-1.js |
| itApi | 34289 | 8 | — | 0480-tools-1.js |
| loadCAD | 34298 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 34304 | 4 | — | 0480-tools-1.js |
| cadApi | 34308 | 12 | — | 0480-tools-1.js |
| openCAD | 34320 | 4 | — | 0480-tools-1.js |
| pickCad | 34326 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 34351 | 8 | — | 0480-tools-1.js |
| cadArrived | 34359 | 26 | — | 0480-tools-1.js |
| loadAR | 34386 | 1 | — | 0480-tools-1.js |
| loadAR0 | 34389 | 4 | — | 0480-tools-1.js |
| arApi | 34395 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 34402 | 3 | — | 0480-tools-1.js |
| loadTech | 34408 | 4 | — | 0480-tools-1.js |
| jsonOf | 34412 | 1 | — | 0480-tools-1.js |
| techApi | 34413 | 23 | — | 0480-tools-1.js |
| openTech | 34436 | 3 | — | 0480-tools-1.js |
| openToolLine | 34440 | 1 | — | 0480-tools-1.js |
| itKindOf | 34445 | 17 | — | 0480-tools-1.js |
| itWork | 34462 | 4 | — | 0480-tools-1.js |
| itPreview | 34467 | 8 | — | 0480-tools-1.js |
| itCommit | 34476 | 13 | — | 0480-tools-1.js |
| updateItBand | 34492 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 34508 | 3 | — | 0480-tools-1.js |
| useTool | 34511 | 11 | — | 0480-tools-1.js |
| toolRow | 34522 | 5 | — | 0480-tools-1.js |
| openTools | 34527 | 57 | — | 0480-tools-1.js |
| PH_CATS | 34593 | 2 | — | 0480-tools-1.js |
| PV | 34596 | 23 | — | 0480-tools-1.js |
| PHYS | 34621 | 146 | — | 0480-tools-1.js |
| sigDigits | 34768 | 8 | — | 0480-tools-1.js |
| sigRound | 34780 | 17 | — | 0480-tools-1.js |
| unitShow | 34798 | 1 | — | 0480-tools-1.js |
| supNum | 34799 | 1 | — | 0480-tools-1.js |
| unitDim | 34802 | 8 | — | 0480-tools-1.js |
| closedExpr | 34813 | 1 | — | 0480-tools-1.js |
| physValue | 34814 | 16 | — | 0480-tools-1.js |
| physParse | 34831 | 6 | — | 0480-tools-1.js |
| physAsk | 34850 | 1 | — | 0480-tools-1.js |
| physGate | 34852 | 21 | — | 0480-tools-1.js |
| physSolve | 34873 | 52 | — | 0480-tools-1.js |
| openPhysicsTool | 34925 | 189 | — | 0480-tools-1.js |
| PR_UNITS | 35122 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 35123 | 1 | — | 0480-tools-1.js |
| prRng | 35126 | 5 | — | 0480-tools-1.js |
| prGcd | 35131 | 1 | — | 0480-tools-1.js |
| prQ | 35132 | 1 | — | 0480-tools-1.js |
| prQtext | 35133 | 1 | — | 0480-tools-1.js |
| prPoly | 35136 | 9 | — | 0480-tools-1.js |
| prMake | 35146 | 75 | — | 0480-tools-1.js |
| prSteps | 35222 | 1 | — | 0480-tools-1.js |
| prAsk | 35223 | 6 | — | 0480-tools-1.js |
| prAnswer | 35230 | 8 | — | 0480-tools-1.js |
| prParts | 35239 | 7 | — | 0480-tools-1.js |
| prJudge | 35247 | 23 | — | 0480-tools-1.js |
| prHint | 35271 | 11 | — | 0480-tools-1.js |
| prRedo | 35282 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 35283 | 1 | — | 0480-tools-1.js |
| prRedoDel | 35284 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 35288 | 2 | — | 0480-tools-1.js |
| prIsIT | 35290 | 1 | — | 0480-tools-1.js |
| prSub | 35291 | 1 | — | 0480-tools-1.js |
| prGroup4 | 35292 | 1 | — | 0480-tools-1.js |
| prMakeIT | 35293 | 76 | — | 0480-tools-1.js |
| prAskIT | 35369 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 35395 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 35407 | 18 | — | 0480-tools-1.js |
| prHintIT | 35426 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 35454 | 32 | — | 0480-tools-1.js |
| itGoName | 35602 | 6 | — | 0490-tools-2.js |
| itGo | 35608 | 4 | — | 0490-tools-2.js |
| itIndexInto | 35613 | 23 | — | 0490-tools-2.js |
| openITIndex | 35636 | 12 | — | 0490-tools-2.js |
| prPrintPage | 35650 | 13 | — | 0490-tools-2.js |
| prPrint | 35663 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 35673 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 35783 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 35867 | 1 | — | 0490-tools-2.js |
| cardOf | 35876 | 1 | — | 0490-tools-2.js |
| levelName | 35877 | 1 | — | 0490-tools-2.js |
| openLearn | 35878 | 30 | — | 0490-tools-2.js |
| cardGraph | 35909 | 37 | — | 0490-tools-2.js |
| cardExample | 35950 | 18 | — | 0490-tools-2.js |
| cardSection | 35968 | 1 | — | 0490-tools-2.js |
| symLearned | 35985 | 1 | — | 0490-tools-2.js |
| symDictInto | 35986 | 25 | — | 0490-tools-2.js |
| symExample | 36015 | 7 | — | 0490-tools-2.js |
| symSlider | 36023 | 28 | — | 0490-tools-2.js |
| openSymCard | 36052 | 25 | — | 0490-tools-2.js |
| openSymPractice | 36079 | 33 | — | 0490-tools-2.js |
| openCard | 36113 | 34 | — | 0490-tools-2.js |
| autoArgs | 36148 | 1 | — | 0490-tools-2.js |
| openAutoCard | 36149 | 27 | — | 0490-tools-2.js |
| keyWhere | 36180 | 8 | — | 0490-tools-2.js |
| howShown | 36188 | 1 | — | 0490-tools-2.js |
| howGo | 36189 | 1 | — | 0490-tools-2.js |
| howRow | 36190 | 9 | — | 0490-tools-2.js |
| cardForLine | 36200 | 24 | — | 0490-tools-2.js |
| cardKeys | 36225 | 1 | — | 0490-tools-2.js |
| cardHow | 36230 | 7 | — | 0490-tools-2.js |
| lsE | 36238 | 1 | — | 0490-tools-2.js |
| lsS | 36239 | 1 | — | 0490-tools-2.js |
| ownText | 36241 | 1 | — | 0490-tools-2.js |
| lessonFill | 36252 | 10 | — | 0490-tools-2.js |
| prHow | 36264 | 1 | — | 0490-tools-2.js |
| unitSheet | 36267 | 10 | — | 0490-tools-2.js |
| newestLine | 36280 | 1 | — | 0490-tools-2.js |
| openToolId | 36281 | 1 | — | 0490-tools-2.js |
| open3dTry | 36282 | 7 | — | 0490-tools-2.js |
| needLine | 36289 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 36290 | 36 | — | 0490-tools-2.js |
| openAppCard | 36326 | 9 | — | 0490-tools-2.js |
| ownFormulas | 36345 | 4 | — | 0490-tools-2.js |
| openAreaTool | 36350 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 36358 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 36370 | 8 | — | 0500-lists.js |
| openLists | 36378 | 6 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 36402 | 2 | — | 0510-result-actions.js |
| copyActs | 36404 | 1 | — | 0510-result-actions.js |
| valueSheet | 36405 | 6 | — | 0510-result-actions.js |
| resultSheet | 36419 | 11 | — | 0510-result-actions.js |
| shownToEngine | 36432 | 7 | — | 0510-result-actions.js |
| keepResult | 36447 | 8 | — | 0510-result-actions.js |
| keepResultLine | 36457 | 51 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 36633 | 208 | S, lastSaved | 0520-settings.js |
| settingsChanged | 36841 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| chipNeeded | 36883 | 1 | — | 0520-settings.js |
| updateChips | 36884 | 12 | — | 0520-settings.js |
| fitBar | 36904 | 6 | — | 0520-settings.js |
| fitEntry | 36929 | 27 | — | 0520-settings.js |
| fieldInSight | 36958 | 6 | — | 0520-settings.js |
| setPrecisionNow | 36968 | 10 | — | 0520-settings.js |
| precisionOther | 36979 | 6 | — | 0520-settings.js |
| cycle | 36985 | 7 | — | 0520-settings.js |
| quickNow | 36996 | 1 | — | 0520-settings.js |
| quickSheet | 36997 | 21 | sheetResolve | 0520-settings.js |
| setQuick | 37019 | 6 | — | 0520-settings.js |
| saveSettings | 37030 | 7 | lastSaved | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 37048 | 5 | — | 0530-about.js |
| shareApp | 37054 | 6 | — | 0530-about.js |
| sendFeedback | 37062 | 9 | — | 0530-about.js |
| openAbout | 37071 | 51 | — | 0530-about.js |
| loadLicenses | 37123 | 10 | — | 0530-about.js |
| openLicenses | 37133 | 25 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 37162 | 1 | — | 0540-pro.js |
| proPrompt | 37168 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 37205 | 5 | — | 0540-pro.js |
| openTerms | 37213 | 1 | — | 0540-pro.js |
| cautionLine | 37219 | 4 | — | 0540-pro.js |
| joinSentences | 37224 | 4 | — | 0540-pro.js |
| PRO_FIXED | 37229 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 37241 | 1 | — | 0540-pro.js |
| PRO_LINE | 37243 | 24 | — | 0540-pro.js |
| PRO_INFO | 37268 | 32 | — | 0540-pro.js |
| proFeatures | 37304 | 7 | — | 0540-pro.js |
| proIco | 37334 | 6 | — | 0540-pro.js |
| freeFeatures | 37341 | 6 | — | 0540-pro.js |
| openPro | 37347 | 7 | — | 0540-pro.js |
| proStrip | 37358 | 18 | — | 0540-pro.js |
| fillPro | 37376 | 78 | — | 0540-pro.js |
| buyPro | 37454 | 4 | — | 0540-pro.js |
| restorePro | 37458 | 5 | — | 0540-pro.js |
| proChanged | 37464 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 37480 | 30 | — | 0550-export.js |
| plainNumber | 37515 | 4 | — | 0550-export.js |
| clearHistImport | 37527 | 4 | histImport | 0550-export.js |
| importHistory | 37531 | 6 | histImport | 0550-export.js |
| csvContext | 37552 | 6 | — | 0550-export.js |
| readContext | 37558 | 13 | — | 0550-export.js |
| mapSnapshot | 37571 | 1 | — | 0550-export.js |
| fitFormOk | 37576 | 1 | — | 0550-export.js |
| histArith | 37577 | 1 | — | 0550-export.js |
| histValueOk | 37578 | 1 | — | 0550-export.js |
| saysExact | 37581 | 1 | — | 0550-export.js |
| keptValueOk | 37582 | 1 | — | 0550-export.js |
| histDec | 37590 | 1 | — | 0550-export.js |
| histKindCell | 37598 | 1 | — | 0550-export.js |
| histValueCell | 37606 | 1 | — | 0550-export.js |
| histSolFits | 37609 | 9 | — | 0550-export.js |
| histValueFits | 37621 | 21 | — | 0550-export.js |
| histToolFromFile | 37646 | 15 | — | 0550-export.js |
| exprForm | 37665 | 1 | — | 0550-export.js |
| histKeyExpr | 37666 | 1 | — | 0550-export.js |
| histFromComma | 37668 | 7 | — | 0550-export.js |
| histFromFile | 37679 | 6 | — | 0550-export.js |
| histExprFromFile | 37688 | 4 | — | 0550-export.js |
| histMinute | 37694 | 1 | — | 0550-export.js |
| histFileSame | 37707 | 23 | — | 0550-export.js |
| histAnswerKey | 37733 | 6 | — | 0550-export.js |
| histSameLine | 37742 | 2 | — | 0550-export.js |
| renumberRead | 37748 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 37763 | 6 | — | 0550-export.js |
| parseHistoryFile | 37770 | 98 | — | 0550-export.js |
| histCsvKey | 37893 | 1 | — | 0550-export.js |
| readHistoryFile | 37902 | 85 | histPinned | 0550-export.js |
| historyFileText | 37991 | 1 | — | 0550-export.js |
| exportHistory | 37994 | 18 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 38018 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 38023 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 38031 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 38041 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 38047 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 38056 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 38074 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 38104 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 38127 | 7 | — | 0560-quick-ways-into-the.js |
| saveText | 38139 | 11 | savingWhat | 0560-quick-ways-into-the.js |
| fileSaved | 38150 | 15 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 38188 | 7 | — | 0570-back-pause.js |
| resetKeys | 38199 | 5 | — | 0570-back-pause.js |
| resetSheet | 38204 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 38229 | 12 | — | 0570-back-pause.js |
| undoReady | 38243 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 38247 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 38249 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 38252 | 7 | — | 0570-back-pause.js |
| resetAll | 38259 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 38289 | 5 | — | 0570-back-pause.js |
| putBackDefs | 38298 | 23 | — | 0570-back-pause.js |
| defsOf | 38321 | 1 | — | 0570-back-pause.js |
| namesGone | 38323 | 10 | — | 0570-back-pause.js |
| putBackLater | 38336 | 7 | — | 0570-back-pause.js |
| lostSheet | 38345 | 10 | — | 0570-back-pause.js |
| resetUndo | 38355 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 38416 | 7 | — | 0570-back-pause.js |
| backupPartOf | 38425 | 4 | — | 0570-back-pause.js |
| plainObj | 38429 | 1 | — | 0570-back-pause.js |
| keptInner | 38431 | 1 | — | 0570-back-pause.js |
| nameOk | 38433 | 1 | — | 0570-back-pause.js |
| textOk | 38434 | 1 | — | 0570-back-pause.js |
| defVarOk | 38435 | 1 | — | 0570-back-pause.js |
| defFuncOk | 38436 | 1 | — | 0570-back-pause.js |
| symIdsOk | 38439 | 2 | — | 0570-back-pause.js |
| backupValue | 38442 | 57 | — | 0570-back-pause.js |
| backupCheck | 38502 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 38551 | 4 | — | 0570-back-pause.js |
| utf8Size | 38576 | 10 | — | 0570-back-pause.js |
| megabytes | 38586 | 1 | — | 0570-back-pause.js |
| groupedInt | 38587 | 1 | — | 0570-back-pause.js |
| backupOver | 38589 | 35 | — | 0570-back-pause.js |
| backupData | 38625 | 24 | — | 0570-back-pause.js |
| backupExport | 38649 | 31 | — | 0570-back-pause.js |
| backupSaved | 38681 | 12 | — | 0570-back-pause.js |
| backupImportPick | 38695 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 38713 | 13 | — | 0570-back-pause.js |
| backupArrived | 38727 | 7 | — | 0570-back-pause.js |
| backupSheet | 38735 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 38765 | 1 | — | 0570-back-pause.js |
| defineEach | 38767 | 13 | — | 0570-back-pause.js |
| backupApply | 38780 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 38831 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 38832 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 38865 | 3 | — | 0580-boot.js |
| activeSkin | 38868 | 1 | — | 0580-boot.js |
| skinFace | 38870 | 6 | — | 0580-boot.js |
| openSettingAt | 38877 | 8 | — | 0580-boot.js |
| openThemes | 38886 | 5 | — | 0580-boot.js |
| closeSkinTip | 38896 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 38897 | 21 | skinTip | 0580-boot.js |
| tellBars | 38921 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 38931 | 7 | — | 0580-boot.js |
| addKeyHint | 38939 | 4 | — | 0580-boot.js |
| syncKeyHints | 38943 | 6 | — | 0580-boot.js |
| fitKeyHints | 38951 | 13 | — | 0580-boot.js |
| applyTheme | 38965 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 38996 | 18 | ratesTime | 0580-boot.js |
| localizeStatic | 39021 | 19 | — | 0580-boot.js |
| chooseLanguage | 39043 | 5 | — | 0580-boot.js |
| langAutoLabel | 39049 | 5 | — | 0580-boot.js |
| langAutoNote | 39054 | 1 | — | 0580-boot.js |
| setLanguage | 39055 | 25 | — | 0580-boot.js |
| boot | 39104 | 29 | — | 0580-boot.js |
| startupMark | 39138 | 8 | — | 0580-boot.js |
| startEngine | 39146 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
