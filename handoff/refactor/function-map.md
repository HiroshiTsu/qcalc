# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 39,210、ページの関数の一番上の関数 1,799、共有の変数（let）123。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 24745 | 786 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 32870 | 747 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 31907 | 684 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 26165 | 533 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5743 | 270 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| buildConverter | 33784 | 255 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| modelOverlay | 24489 | 251 | 3D plot | 0310-3d-plot-3.js |
| openSections | 27619 | 247 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| simpleTool | 29717 | 220 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openPlot | 14814 | 213 | sliders (1.15.0) | 0190-sliders.js |
| openSettings | 36638 | 208 | settings | 0520-settings.js |
| curveSolidShape | 18191 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 26834 | 202 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 23574 | 196 | 3D plot | 0310-3d-plot-3.js |
| openWhole | 9712 | 191 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 20880 | 189 | 3D plot | 0290-3d-plot-1.js |
| openPhysicsTool | 34930 | 189 | tools | 0480-tools-1.js |
| surfacePaint | 22567 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 21652 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 18414 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| applyHistEdit | 12233 | 161 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| liquidMesh | 23366 | 161 | 3D plot | 0300-3d-plot-2.js |
| notePasteRead | 31503 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 28048 | 154 | user definitions | 0380-user-definitions.js |
| buildVolume3d | 18978 | 146 | volume (3D graph) | 0260-volume.js |
| PHYS | 34626 | 146 | tools | 0480-tools-1.js |
| revShells | 17670 | 145 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| buildRevolution | 17934 | 143 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| casTry | 5044 | 142 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| setupPlotGestures | 15518 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 12403 | 20 | 18 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1873 | 7 | 10 | addToolLine, commitWork, keepResultLine, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2868 | 17 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| histNo | 1695 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 11454 | 40 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1880 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2373 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| ratesTime | 28229 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 8827 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2835 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 28342 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 31779 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1877 | 57 | 2 | keepLine, releaseKept |
| histSel | 1855 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1882 | 8 | 2 | liveCell, liveCellOff |
| page | 2164 | 8 | 2 | setPage, settingsChanged |
| sugData | 13564 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1857 | 5 | 2 | memAdd, memOp |
| backupTip | 38831 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1855 | 4 | 2 | closeNews, showNews |
| fromBand | 1883 | 4 | 2 | hideFromBand, showFromBand |
| stopping | 5672 | 4 | 2 | commit, commitWork |
| ansLater | 569 | 3 | 2 | ansAgain, ansBack |
| committing | 5672 | 3 | 2 | commit, commitWork |
| skinTip | 38896 | 3 | 2 | closeSkinTip, maybeSkinTip |
| toastTimer | 347 | 2 | 2 | hideToast, toast |
| histQuery | 1855 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1882 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1953 | 2 | 2 | autoFold, foldKeys |
| refitT | 853 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 937 | 1 | 2 | openSettings, saveSettings |
| livePending | 1881 | 1 | 2 | exprChanged, showPreview |
| previewAgain | 3589 | 1 | 2 | runPreview, stopPreview |
| commitWaiting | 5672 | 1 | 2 | commitWork, startEngine |
| nextOpts | 12892 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 13564 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 37529 | 1 | 2 | clearHistImport, importHistory |
| savingWhat | 38139 | 1 | 2 | fileSaved, saveText |
| S | 902 | 81 | 1 | openSettings |
| NF | 969 | 46 | 1 | applyNumFmt |
| commaMode | 969 | 30 | 1 | applyNumFmt |
| engineReady | 3589 | 11 | 1 | startEngine |
| ansNos | 1713 | 10 | 1 | setAnsNos |
| PRO | 1255 | 6 | 1 | proChanged |
| dualKeys | 2373 | 6 | 1 | applyDualKeys |
| keysFolded | 2417 | 6 | 1 | foldKeys |
| rpnKeys | 2328 | 5 | 1 | buildKeypad |
| histTouching | 1896 | 4 | 1 | histTouchEnd |
| digitsSeen | 29139 | 4 | 1 | digitsMark |
| histReveal | 1886 | 3 | 1 | revealHistLine |
| pinch | 2013 | 3 | 1 | bindPinch |
| engineName | 37043 | 3 | 1 | startEngine |
| ansFromPage | 579 | 2 | 1 | setAnsFromPage |
| liveRes | 1881 | 2 | 1 | showPreview |
| progEl | 2545 | 2 | 1 | progBand |
| rpnEl | 2745 | 2 | 1 | rpnPaint |
| previewTimer | 3589 | 2 | 1 | exprChanged |
| busyTimer | 5672 | 2 | 1 | commitWork |
| flashTimer | 6036 | 2 | 1 | flashRecorded |
| iRad | 15929 | 2 | 1 | computeCurveSolid |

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
| textMax | 831 | 1 | — | 0040-settings.js |
| clampText | 832 | 1 | — | 0040-settings.js |
| textFactor | 833 | 1 | — | 0040-settings.js |
| textScale | 834 | 1 | — | 0040-settings.js |
| histScale | 835 | 1 | — | 0040-settings.js |
| wrapMode | 843 | 1 | — | 0040-settings.js |
| wrapChars | 844 | 1 | — | 0040-settings.js |
| applyWrap | 845 | 5 | — | 0040-settings.js |
| applyTextSize | 854 | 16 | fitScales, refitT | 0040-settings.js |
| refitLines | 870 | 5 | refitT | 0040-settings.js |
| setTextFactor | 877 | 8 | — | 0040-settings.js |

### number format

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| deviceLocale | 951 | 4 | — | 0050-number-format.js |
| localeFormat | 958 | 11 | — | 0050-number-format.js |
| groupLike | 976 | 14 | — | 0050-number-format.js |
| applyNumFmt | 991 | 5 | NF, commaMode | 0050-number-format.js |
| mapSeps | 1030 | 14 | — | 0050-number-format.js |
| isDigit | 1044 | 1 | — | 0050-number-format.js |
| ungroupDots | 1050 | 5 | — | 0050-number-format.js |
| unApart | 1058 | 1 | — | 0050-number-format.js |
| toInternal | 1059 | 12 | — | 0050-number-format.js |
| basedPoint | 1072 | 1 | — | 0050-number-format.js |
| toDisplay | 1077 | 1 | — | 0050-number-format.js |
| answerDisplay | 1079 | 1 | — | 0050-number-format.js |
| withSigns | 1080 | 7 | — | 0050-number-format.js |
| displayed | 1087 | 8 | — | 0050-number-format.js |
| mathSource | 1112 | 13 | — | 0050-number-format.js |
| commaMath | 1126 | 17 | — | 0050-number-format.js |
| decSign | 1144 | 1 | — | 0050-number-format.js |
| digitSpaces | 1156 | 27 | — | 0050-number-format.js |
| groupedRun | 1186 | 11 | — | 0050-number-format.js |
| barsProblem | 1200 | 5 | — | 0050-number-format.js |
| formatProblem | 1206 | 37 | — | 0050-number-format.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| readPro | 1256 | 8 | — | 0060-pro.js |
| proOffered | 1264 | 1 | — | 0060-pro.js |
| hasPro | 1265 | 1 | — | 0060-pro.js |
| proGate | 1336 | 6 | — | 0060-pro.js |
| maxPrecision | 1342 | 1 | — | 0060-pro.js |
| try3dLeft | 1352 | 4 | — | 0060-pro.js |
| can3d | 1356 | 1 | — | 0060-pro.js |
| may3d | 1358 | 1 | — | 0060-pro.js |
| open3dOk | 1360 | 6 | — | 0060-pro.js |
| startTry3d | 1366 | 6 | — | 0060-pro.js |
| endTry3d | 1373 | 7 | — | 0060-pro.js |
| showTry3d | 1380 | 1 | — | 0060-pro.js |
| trycadLeft | 1385 | 1 | — | 0060-pro.js |
| trycadMark | 1389 | 1 | — | 0060-pro.js |
| trycadWasOn | 1390 | 1 | — | 0060-pro.js |
| cadOk | 1391 | 12 | — | 0060-pro.js |
| endTrycad | 1403 | 6 | — | 0060-pro.js |
| left3d | 1411 | 6 | — | 0060-pro.js |
| reviewApi | 1441 | 4 | — | 0060-pro.js |
| reviewRec | 1445 | 1 | — | 0060-pro.js |
| installTime | 1453 | 6 | — | 0060-pro.js |
| reviewWhy | 1460 | 22 | — | 0060-pro.js |
| reviewMoment | 1483 | 6 | — | 0060-pro.js |
| askReview | 1489 | 6 | — | 0060-pro.js |
| reviewNote | 1495 | 1 | — | 0060-pro.js |
| noteUse | 1501 | 5 | — | 0060-pro.js |
| countGoodAnswer | 1506 | 9 | — | 0060-pro.js |
| reviewDone | 1516 | 7 | — | 0060-pro.js |
| decimalsOnly | 1530 | 1 | — | 0060-pro.js |
| withFraction | 1532 | 1 | — | 0060-pro.js |
| optsFor | 1533 | 4 | — | 0060-pro.js |
| addNotes | 1540 | 4 | — | 0060-pro.js |
| exactBeside | 1547 | 4 | — | 0060-pro.js |
| plainerForms | 1551 | 18 | — | 0060-pro.js |
| engineOpts | 1569 | 7 | — | 0060-pro.js |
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
| givenExpr | 3555 | 24 | — | 0090-elements-2.js |
| normalizeField | 3579 | 7 | — | 0090-elements-2.js |
| noteField | 3596 | 9 | — | 0090-elements-2.js |
| stepField | 3605 | 13 | — | 0090-elements-2.js |
| syncTyping | 3620 | 1 | — | 0090-elements-2.js |
| exprChanged | 3621 | 19 | livePending, previewTimer | 0090-elements-2.js |
| withoutOpenTo | 3642 | 1 | — | 0090-elements-2.js |
| asRead | 3643 | 1 | — | 0090-elements-2.js |
| treeProblem | 3645 | 23 | — | 0090-elements-2.js |
| isOpen | 3669 | 1 | — | 0090-elements-2.js |
| updateMathView | 3673 | 32 | — | 0090-elements-2.js |
| sameAsNotation | 3706 | 9 | — | 0090-elements-2.js |
| mathMarks | 3718 | 9 | — | 0090-elements-2.js |
| naturalSource | 3731 | 8 | — | 0090-elements-2.js |
| revealAt | 3739 | 10 | — | 0090-elements-2.js |
| revealIn | 3750 | 5 | — | 0090-elements-2.js |
| inputNotes | 3801 | 72 | — | 0090-elements-2.js |
| withNotes | 3875 | 10 | — | 0090-elements-2.js |
| previewFor | 3887 | 24 | — | 0090-elements-2.js |
| previewAnswer | 3912 | 9 | — | 0090-elements-2.js |
| previewRefs | 3924 | 9 | — | 0090-elements-2.js |
| stopPreview | 3935 | 1 | previewAgain | 0090-elements-2.js |
| runPreview | 3936 | 32 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 3975 | 17 | — | 0090-elements-2.js |
| resultOf | 3994 | 1 | — | 0090-elements-2.js |
| shownText | 3995 | 6 | — | 0090-elements-2.js |
| displayResult | 4001 | 7 | — | 0090-elements-2.js |
| typedAgain | 4012 | 5 | — | 0090-elements-2.js |
| copyResultText | 4017 | 5 | — | 0090-elements-2.js |
| latexOf | 4025 | 31 | — | 0090-elements-2.js |
| unitsTeX | 4059 | 20 | — | 0090-elements-2.js |
| ungroupText | 4081 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 4087 | 4 | — | 0090-elements-2.js |
| resultText | 4091 | 4 | — | 0090-elements-2.js |
| splitMatrices | 4102 | 40 | — | 0090-elements-2.js |
| supText | 4155 | 1 | — | 0090-elements-2.js |
| topApprox | 4157 | 13 | — | 0090-elements-2.js |
| answerWords | 4173 | 6 | — | 0090-elements-2.js |
| resultLines | 4180 | 7 | — | 0090-elements-2.js |
| hasUnits | 4188 | 1 | — | 0090-elements-2.js |
| noEndZeros | 4196 | 7 | — | 0090-elements-2.js |
| numberNodes | 4206 | 41 | — | 0090-elements-2.js |
| plainInto | 4248 | 14 | — | 0090-elements-2.js |
| groupText | 4268 | 14 | — | 0090-elements-2.js |
| mathWords | 4286 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 4350 | 8 | — | 0090-elements-2.js |
| mjRedraw | 4381 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 4418 | 7 | — | 0090-elements-2.js |
| showResult | 4425 | 20 | — | 0090-elements-2.js |
| showReply | 4445 | 1 | — | 0090-elements-2.js |
| fitLines | 4448 | 34 | — | 0090-elements-2.js |
| isMathWord | 4485 | 1 | — | 0090-elements-2.js |
| mathResult | 4488 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4701 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4702 | 6 | — | 0090-elements-2.js |
| argName | 4788 | 8 | — | 0090-elements-2.js |
| argNames | 4796 | 1 | — | 0090-elements-2.js |
| kindText | 4797 | 7 | — | 0090-elements-2.js |
| localMessage | 4806 | 16 | — | 0090-elements-2.js |
| sayable | 4830 | 1 | — | 0090-elements-2.js |
| POLE | 4831 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 4832 | 1 | — | 0090-elements-2.js |
| typedCall | 4834 | 4 | — | 0090-elements-2.js |
| TOO_LARGE | 4838 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 4849 | 1 | — | 0100-giac-1.js |
| casKind | 4853 | 4 | — | 0100-giac-1.js |
| lateReply | 4857 | 1 | — | 0100-giac-1.js |
| casUnsolved | 4859 | 10 | — | 0100-giac-1.js |
| typedDecimal | 4872 | 1 | — | 0100-giac-1.js |
| casApproxOnly | 4873 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 4883 | 7 | — | 0100-giac-1.js |
| casHint | 4891 | 13 | — | 0100-giac-1.js |
| casLoad | 4907 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 4911 | 9 | — | 0100-giac-1.js |
| casFailText | 4922 | 1 | — | 0100-giac-1.js |
| casPlain | 4929 | 1 | — | 0100-giac-1.js |
| casShownPlain | 4930 | 1 | — | 0100-giac-1.js |
| casPlainReply | 4935 | 6 | — | 0100-giac-1.js |
| casChecks | 4944 | 1 | — | 0100-giac-1.js |
| casSame | 4945 | 1 | — | 0100-giac-1.js |
| casClose | 4945 | 1 | — | 0100-giac-1.js |
| casBoolNum | 4946 | 1 | — | 0100-giac-1.js |
| casCheck | 4946 | 1 | — | 0100-giac-1.js |
| casPoleFail | 4953 | 26 | — | 0100-giac-1.js |
| casSidesFail | 4983 | 21 | — | 0100-giac-1.js |
| casAngled | 5009 | 1 | — | 0100-giac-1.js |
| giacPairExact | 5015 | 16 | — | 0100-giac-1.js |
| casSigned | 5034 | 9 | — | 0100-giac-1.js |
| casTry | 5044 | 142 | casUsed | 0100-giac-1.js |
| withGiac | 5192 | 21 | — | 0100-giac-1.js |
| undoneMessage | 5215 | 69 | — | 0100-giac-1.js |
| whyNone | 5285 | 6 | — | 0100-giac-1.js |
| topArgs | 5292 | 10 | — | 0100-giac-1.js |
| orderNote | 5304 | 3 | — | 0100-giac-1.js |
| INFINITE_SUM | 5307 | 1 | — | 0100-giac-1.js |
| engineForm | 5308 | 1 | — | 0100-giac-1.js |
| exactAgain | 5319 | 11 | — | 0100-giac-1.js |
| fixIntegral | 5330 | 32 | — | 0100-giac-1.js |
| QUANTITY | 5368 | 15 | — | 0100-giac-1.js |
| quantityName | 5383 | 1 | — | 0100-giac-1.js |
| dimText | 5385 | 12 | — | 0100-giac-1.js |
| mismatchNote | 5397 | 4 | — | 0100-giac-1.js |
| unitsNamed | 5407 | 11 | — | 0100-giac-1.js |
| targetOf | 5419 | 19 | — | 0100-giac-1.js |
| dimSum | 5439 | 1 | — | 0100-giac-1.js |
| powersOf | 5440 | 1 | — | 0100-giac-1.js |
| sourceOf | 5442 | 17 | — | 0100-giac-1.js |
| KIND_NAME | 5461 | 1 | — | 0100-giac-1.js |
| oneOfKinds | 5462 | 1 | — | 0100-giac-1.js |
| otherKind | 5463 | 1 | — | 0100-giac-1.js |
| nearKind | 5466 | 2 | — | 0100-giac-1.js |
| showUnitLine | 5522 | 25 | — | 0100-giac-1.js |
| showPreview | 5555 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 5567 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 5568 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 5569 | 39 | — | 0100-giac-1.js |
| inchHint | 5611 | 10 | — | 0100-giac-1.js |
| zeroPowIn | 5625 | 1 | — | 0100-giac-1.js |
| symbolNote | 5628 | 21 | — | 0100-giac-1.js |
| inNote | 5650 | 4 | — | 0100-giac-1.js |
| inchNote | 5654 | 10 | — | 0100-giac-1.js |
| cutMessage | 5665 | 6 | — | 0100-giac-1.js |
| fieldEnd | 5687 | 1 | — | 0100-giac-1.js |
| fieldStep | 5688 | 1 | — | 0100-giac-1.js |
| later | 5689 | 1 | — | 0100-giac-1.js |
| waits | 5690 | 1 | — | 0100-giac-1.js |
| commit | 5711 | 17 | committing, stopping | 0100-giac-1.js |
| unanswered | 5730 | 7 | — | 0100-giac-1.js |
| exactCame | 5740 | 3 | — | 0100-giac-1.js |
| commitWork | 5743 | 270 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 6028 | 1 | — | 0100-giac-1.js |
| keptStale | 6029 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 6033 | 1 | — | 0100-giac-1.js |
| flashRecorded | 6037 | 8 | flashTimer | 0100-giac-1.js |
| keptShow | 6047 | 12 | — | 0100-giac-1.js |
| keepLine | 6059 | 37 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 6100 | 20 | — | 0100-giac-1.js |
| releaseKept | 6122 | 31 | kept | 0100-giac-1.js |
| keptRoom | 6154 | 1 | — | 0100-giac-1.js |
| keptCut | 6161 | 50 | — | 0100-giac-1.js |
| keptStillNewest | 6212 | 5 | — | 0100-giac-1.js |
| refreshDefined | 6237 | 15 | defCount | 0100-giac-1.js |
| saveArgs | 6270 | 16 | — | 0100-giac-1.js |
| definitionKept | 6288 | 23 | — | 0100-giac-1.js |
| definitionMade | 6311 | 11 | — | 0100-giac-1.js |
| setInput | 6322 | 12 | — | 0100-giac-1.js |
| hasAns | 6340 | 1 | — | 0110-giac-2.js |
| ansResolved | 6341 | 14 | — | 0110-giac-2.js |
| nativeFailed | 6362 | 7 | — | 0110-giac-2.js |
| announce | 6394 | 7 | — | 0110-giac-2.js |
| formBoxes | 6427 | 1 | — | 0110-giac-2.js |
| cfRow | 6429 | 1 | — | 0110-giac-2.js |
| cfCol | 6430 | 1 | — | 0110-giac-2.js |
| cfOp | 6431 | 1 | — | 0110-giac-2.js |
| cfBig | 6432 | 1 | — | 0110-giac-2.js |
| cfT | 6433 | 1 | — | 0110-giac-2.js |
| cfLbl | 6434 | 1 | — | 0110-giac-2.js |
| textWidth | 6534 | 1 | — | 0110-giac-2.js |
| cfTeX | 6536 | 1 | — | 0110-giac-2.js |
| renderTeX | 6537 | 4 | — | 0110-giac-2.js |
| scanBox | 6545 | 11 | — | 0110-giac-2.js |
| boxText | 6557 | 5 | — | 0110-giac-2.js |
| asUnknown | 6565 | 5 | — | 0110-giac-2.js |
| formUnknown | 6573 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 6575 | 9 | — | 0110-giac-2.js |
| formVar | 6585 | 5 | — | 0110-giac-2.js |
| formValue | 6590 | 10 | — | 0110-giac-2.js |
| eqNames | 6601 | 4 | — | 0110-giac-2.js |
| countEq | 6605 | 1 | — | 0110-giac-2.js |
| formProblems | 6607 | 36 | — | 0110-giac-2.js |
| formMissing | 6644 | 9 | — | 0110-giac-2.js |
| openForm | 6654 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6777 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6839 | 24 | — | 0110-giac-2.js |
| matrixLayout | 6863 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 6913 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 6917 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 6952 | 7 | — | 0110-giac-2.js |
| showCellPos | 6959 | 5 | — | 0110-giac-2.js |
| matrixExpr | 6964 | 27 | — | 0110-giac-2.js |
| equationsLayout | 6993 | 10 | — | 0110-giac-2.js |
| saveEqCells | 7003 | 1 | — | 0110-giac-2.js |
| buildEquations | 7004 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 7038 | 2 | — | 0110-giac-2.js |
| removeEquation | 7040 | 10 | — | 0110-giac-2.js |
| eqVarNames | 7051 | 6 | — | 0110-giac-2.js |
| eqSide | 7058 | 5 | — | 0110-giac-2.js |
| solveExpr | 7063 | 13 | — | 0110-giac-2.js |
| matrixProblem | 7077 | 4 | — | 0110-giac-2.js |
| closeForm | 7081 | 11 | editTarget | 0110-giac-2.js |
| formNext | 7093 | 4 | — | 0110-giac-2.js |
| focusBox | 7100 | 8 | editTarget | 0110-giac-2.js |
| formMove | 7109 | 11 | — | 0110-giac-2.js |
| formEnter | 7123 | 17 | — | 0110-giac-2.js |
| formChanged | 7140 | 68 | — | 0110-giac-2.js |
| revealResult | 7212 | 14 | — | 0110-giac-2.js |
| formInsert | 7227 | 17 | — | 0110-giac-2.js |
| formCalculate | 7244 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 7277 | 8 | — | 0110-giac-2.js |
| formRestore | 7285 | 8 | — | 0110-giac-2.js |
| formRemember | 7294 | 19 | — | 0110-giac-2.js |
| keepDraft | 7316 | 5 | — | 0110-giac-2.js |
| updateFormBar | 7321 | 5 | — | 0110-giac-2.js |
| formStep | 7327 | 14 | — | 0110-giac-2.js |
| formClear | 7341 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 7352 | 23 | — | 0110-giac-2.js |
| matrixCells | 7376 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 7386 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 7399 | 8 | — | 0110-giac-2.js |
| tableIn | 7416 | 18 | — | 0110-giac-2.js |
| splitRow | 7434 | 1 | — | 0110-giac-2.js |
| pasteValue | 7450 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 7458 | 10 | — | 0110-giac-2.js |
| pastedValues | 7469 | 7 | — | 0110-giac-2.js |
| pastedCells | 7477 | 8 | — | 0110-giac-2.js |
| pasteText | 7487 | 6 | — | 0110-giac-2.js |
| clipApi | 7496 | 1 | — | 0110-giac-2.js |
| clipShow | 7499 | 4 | — | 0110-giac-2.js |
| clipLook | 7503 | 8 | — | 0110-giac-2.js |
| clipPaste | 7511 | 11 | — | 0110-giac-2.js |
| pasteChoice | 7524 | 62 | — | 0110-giac-2.js |
| pastedExpr | 7593 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 7602 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 7631 | 27 | — | 0110-giac-2.js |
| parseBlock | 7659 | 14 | — | 0110-giac-2.js |
| matrixPaste | 7673 | 21 | — | 0110-giac-2.js |
| formPaste | 7694 | 28 | — | 0110-giac-2.js |
| splitTop | 7724 | 11 | — | 0110-giac-2.js |
| formFromExpr | 7735 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 7778 | 9 | — | 0110-giac-2.js |
| hasX | 7793 | 1 | — | 0110-giac-2.js |
| r6 | 7794 | 1 | — | 0110-giac-2.js |
| eqVars | 7795 | 4 | — | 0110-giac-2.js |
| formGraphable | 7799 | 19 | — | 0110-giac-2.js |
| resultNumbers | 7819 | 12 | — | 0110-giac-2.js |
| around | 7831 | 1 | — | 0110-giac-2.js |
| pairText | 7832 | 1 | — | 0110-giac-2.js |
| formGraph | 7833 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 7917 | 11 | — | 0120-giac-3.js |
| plotSystem | 7929 | 15 | — | 0120-giac-3.js |
| matrixRows | 7955 | 15 | — | 0120-giac-3.js |
| graphRoute | 7970 | 39 | — | 0120-giac-3.js |
| graphOf | 8009 | 23 | — | 0120-giac-3.js |
| graphLabel | 8033 | 2 | — | 0120-giac-3.js |
| plottable | 8040 | 3 | — | 0120-giac-3.js |
| updateNextBox | 8049 | 1 | — | 0120-giac-3.js |
| beforeClose | 8051 | 4 | — | 0120-giac-3.js |
| selectBox | 8057 | 17 | — | 0120-giac-3.js |
| firstPart | 8076 | 1 | — | 0120-giac-3.js |
| referenceParts | 8090 | 1 | — | 0120-giac-3.js |
| referenceText | 8091 | 1 | — | 0120-giac-3.js |
| replaceRefs | 8092 | 1 | — | 0120-giac-3.js |
| lineRefs | 8094 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 8095 | 20 | — | 0120-giac-3.js |
| bareOfRefs | 8122 | 1 | — | 0120-giac-3.js |
| resolveRefs | 8144 | 1 | — | 0120-giac-3.js |
| asValue | 8147 | 1 | — | 0120-giac-3.js |
| refsPut | 8149 | 23 | — | 0120-giac-3.js |
| putAns | 8178 | 8 | — | 0120-giac-3.js |
| ansPutIn | 8189 | 1 | — | 0120-giac-3.js |
| isOwnName | 8200 | 1 | — | 0120-giac-3.js |
| ansApart | 8201 | 1 | — | 0120-giac-3.js |
| ansFixed | 8202 | 12 | — | 0120-giac-3.js |
| ansNot | 8214 | 4 | — | 0120-giac-3.js |
| expandHistRefs | 8228 | 1 | — | 0120-giac-3.js |
| hasConstant | 8261 | 4 | — | 0120-giac-3.js |
| rowValue | 8266 | 9 | — | 0120-giac-3.js |
| insertText | 8279 | 1 | — | 0120-giac-3.js |
| wrapValue | 8280 | 1 | — | 0120-giac-3.js |
| shownRoundNote | 8283 | 7 | — | 0120-giac-3.js |
| roundHowText | 8291 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 8297 | 1 | — | 0120-giac-3.js |
| approxDecimal | 8303 | 1 | — | 0120-giac-3.js |
| sureZeros | 8308 | 5 | — | 0120-giac-3.js |
| farFrom | 8314 | 8 | — | 0120-giac-3.js |
| halfUlp | 8323 | 1 | — | 0120-giac-3.js |
| keptValue | 8331 | 10 | — | 0120-giac-3.js |
| applyUnc | 8343 | 1 | — | 0120-giac-3.js |
| settlePM | 8348 | 1 | — | 0120-giac-3.js |
| settleUnc | 8353 | 23 | — | 0120-giac-3.js |
| pmRight | 8393 | 1 | — | 0120-giac-3.js |
| lossKind | 8394 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 8409 | 1 | — | 0120-giac-3.js |
| lossFound | 8413 | 18 | — | 0120-giac-3.js |
| settleLoss | 8433 | 35 | — | 0120-giac-3.js |
| lossPreview | 8470 | 6 | — | 0120-giac-3.js |
| decParts | 8478 | 1 | — | 0120-giac-3.js |
| sigDigits | 8480 | 1 | — | 0120-giac-3.js |
| roundSig | 8482 | 1 | — | 0120-giac-3.js |
| decAgree | 8484 | 1 | — | 0120-giac-3.js |
| curPrecision | 8486 | 1 | — | 0120-giac-3.js |
| ansPrecision | 8490 | 1 | — | 0120-giac-3.js |
| ansBack | 8506 | 10 | ansLater | 0120-giac-3.js |
| isSure | 8524 | 1 | — | 0120-giac-3.js |
| bigGet | 8530 | 1 | — | 0120-giac-3.js |
| forgetWorked | 8533 | 1 | — | 0120-giac-3.js |
| bigTried | 8534 | 1 | — | 0120-giac-3.js |
| hpGet | 8535 | 1 | — | 0120-giac-3.js |
| selUnc | 8539 | 5 | — | 0120-giac-3.js |
| lineUsable | 8545 | 1 | — | 0120-giac-3.js |
| refApprox | 8547 | 7 | — | 0120-giac-3.js |
| refineRefs | 8558 | 36 | — | 0120-giac-3.js |
| askExact | 8604 | 8 | — | 0120-giac-3.js |
| askValue | 8612 | 12 | — | 0120-giac-3.js |
| sameAsShown | 8626 | 23 | — | 0120-giac-3.js |
| knowSure | 8651 | 26 | — | 0120-giac-3.js |
| sureRefs | 8678 | 6 | — | 0120-giac-3.js |
| lineAgain | 8689 | 1 | — | 0120-giac-3.js |
| ungrouped | 8690 | 1 | — | 0120-giac-3.js |
| bigExact | 8691 | 28 | — | 0120-giac-3.js |
| endsWithValue | 8732 | 11 | — | 0120-giac-3.js |
| startsWithValue | 8744 | 6 | — | 0120-giac-3.js |
| isFunctionName | 8750 | 4 | — | 0120-giac-3.js |
| insertResult | 8755 | 37 | tapRef | 0120-giac-3.js |
| addTapMark | 8794 | 9 | — | 0120-giac-3.js |
| dropTapMark | 8803 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 8805 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 8811 | 1 | — | 0120-giac-3.js |
| paintTapMark | 8812 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 8820 | 1 | — | 0120-giac-3.js |
| renderHistory | 8828 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 8867 | 4 | — | 0120-giac-3.js |
| drawOlder | 8871 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 8886 | 1 | — | 0120-giac-3.js |
| prettyExpr | 8890 | 12 | — | 0120-giac-3.js |
| historyItem | 8903 | 61 | — | 0120-giac-3.js |
| fitResultBox | 8966 | 21 | — | 0120-giac-3.js |
| fitMatrices | 8992 | 16 | — | 0120-giac-3.js |
| oneItems | 9015 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 9016 | 1 | — | 0120-giac-3.js |
| oneLineMay | 9017 | 11 | — | 0120-giac-3.js |
| oneLines | 9028 | 14 | — | 0120-giac-3.js |
| edgeFade | 9044 | 6 | — | 0120-giac-3.js |
| fadeSel | 9054 | 1 | — | 0120-giac-3.js |
| fadesIn | 9055 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 9068 | 9 | — | 0120-giac-3.js |
| bindLongPress | 9080 | 27 | — | 0120-giac-3.js |
| placeNumbers | 9111 | 46 | numQ | 0120-giac-3.js |
| lineFsMax | 9163 | 1 | — | 0120-giac-3.js |
| lineFsApply | 9164 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 9172 | 34 | sheetResolve | 0120-giac-3.js |
| menuName | 9207 | 1 | — | 0120-giac-3.js |
| historyMenu | 9208 | 93 | — | 0120-giac-3.js |
| functionOfX | 9304 | 8 | — | 0120-giac-3.js |
| outerParens | 9313 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 9332 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 9391 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 9401 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 9411 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 9424 | 5 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 9429 | 11 | — | 0130-next-steps-and-details-1.js |
| formSays | 9441 | 1 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 9443 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 9456 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 9459 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 9479 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 9485 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 9486 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 9493 | 26 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 9523 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 9524 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 9528 | 18 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 9546 | 109 | — | 0130-next-steps-and-details-1.js |
| detailRows | 9664 | 41 | — | 0130-next-steps-and-details-1.js |
| openWhole | 9712 | 191 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 9903 | 61 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 9965 | 34 | — | 0130-next-steps-and-details-1.js |
| unitRows | 10000 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 10021 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 11135 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 11149 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 11152 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 11158 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 11159 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 11176 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 11180 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 11181 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 11193 | 8 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 11203 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 11265 | 38 | — | 0140-next-steps-and-details-2.js |
| openSteps | 11305 | 132 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 11438 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 11480 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 11487 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 11488 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 11500 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 11501 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 11502 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 11503 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 11509 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 11535 | 1 | — | 0150-a-line-of-the.js |
| toolLinePassed | 11549 | 7 | — | 0150-a-line-of-the.js |
| addToolLine | 11556 | 16 | histPinned | 0150-a-line-of-the.js |
| syncLiveRow | 11572 | 62 | — | 0150-a-line-of-the.js |
| liveCell | 11641 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 11683 | 7 | — | 0150-a-line-of-the.js |
| caretX | 11692 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 11701 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 11710 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 11720 | 14 | — | 0150-a-line-of-the.js |
| caretKept | 11736 | 7 | — | 0150-a-line-of-the.js |
| caretDown | 11744 | 5 | — | 0150-a-line-of-the.js |
| revealCaret | 11750 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 11766 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 11771 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 11783 | 1 | — | 0150-a-line-of-the.js |
| escRe | 11784 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 11786 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 11789 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 11795 | 9 | — | 0150-a-line-of-the.js |
| mayHide | 11808 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 11809 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 11811 | 6 | — | 0150-a-line-of-the.js |
| noAnsYet | 11818 | 4 | — | 0150-a-line-of-the.js |
| ansGone | 11836 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 11847 | 1 | — | 0150-a-line-of-the.js |
| editRefs | 11858 | 17 | — | 0150-a-line-of-the.js |
| ownAns | 11879 | 9 | — | 0150-a-line-of-the.js |
| heldFor | 11889 | 6 | — | 0150-a-line-of-the.js |
| memValue | 11899 | 6 | — | 0150-a-line-of-the.js |
| memPut | 11906 | 1 | — | 0150-a-line-of-the.js |
| snapEntry | 11914 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 11915 | 1 | — | 0150-a-line-of-the.js |
| usedBelow | 11964 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 11968 | 10 | — | 0150-a-line-of-the.js |
| recalcNamed | 11978 | 44 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 12027 | 14 | — | 0150-a-line-of-the.js |
| defAbove | 12045 | 1 | — | 0150-a-line-of-the.js |
| usedNames | 12046 | 1 | — | 0150-a-line-of-the.js |
| namesOf | 12047 | 1 | — | 0150-a-line-of-the.js |
| isFunction | 12048 | 1 | — | 0150-a-line-of-the.js |
| usedInDef | 12051 | 4 | — | 0150-a-line-of-the.js |
| namesAt | 12056 | 6 | — | 0150-a-line-of-the.js |
| namesPast | 12063 | 1 | — | 0150-a-line-of-the.js |
| giveLine | 12066 | 13 | — | 0150-a-line-of-the.js |
| giveNames | 12079 | 1 | — | 0150-a-line-of-the.js |
| namesBack | 12081 | 7 | — | 0150-a-line-of-the.js |
| editDependents | 12092 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 12100 | 25 | — | 0150-a-line-of-the.js |
| isAnsNow | 12128 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 12130 | 14 | — | 0150-a-line-of-the.js |
| redrawEntries | 12144 | 12 | — | 0150-a-line-of-the.js |
| revealHistLine | 12160 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 12194 | 11 | — | 0150-a-line-of-the.js |
| madeOf | 12208 | 6 | — | 0150-a-line-of-the.js |
| oneNumber | 12215 | 1 | — | 0150-a-line-of-the.js |
| readingNote | 12216 | 7 | — | 0150-a-line-of-the.js |
| heldHistEdit | 12228 | 5 | — | 0150-a-line-of-the.js |
| applyHistEdit | 12233 | 161 | histEdit | 0150-a-line-of-the.js |
| tapButton | 12395 | 6 | — | 0150-a-line-of-the.js |
| sheet | 12405 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 12423 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 12432 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 12453 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 12459 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 12480 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 12486 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 12496 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 12511 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 12543 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 12548 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 12587 | 15 | undoText | 0150-a-line-of-the.js |
| sheetName | 12617 | 4 | — | 0150-a-line-of-the.js |
| layers | 12621 | 17 | — | 0150-a-line-of-the.js |
| panel | 12640 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 12685 | 72 | — | 0150-a-line-of-the.js |
| fitTitle | 12760 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 12768 | 13 | — | 0150-a-line-of-the.js |
| recalcWithDigits | 12785 | 50 | — | 0150-a-line-of-the.js |
| openRates | 12836 | 27 | ratesTime | 0150-a-line-of-the.js |
| promptSheet | 12866 | 20 | sheetResolve | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 12893 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 12898 | 14 | — | 0160-examples.js |
| runStarter | 12912 | 6 | nextOpts | 0160-examples.js |
| inRadians | 12922 | 1 | — | 0160-examples.js |
| useExample | 13064 | 4 | — | 0160-examples.js |
| openExamples | 13068 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 13104 | 8 | — | 0170-catalogs.js |
| readCatalog | 13112 | 32 | — | 0170-catalogs.js |
| addPrefixed | 13177 | 8 | — | 0170-catalogs.js |
| addCurrencies | 13185 | 7 | — | 0170-catalogs.js |
| catName | 13233 | 1 | — | 0170-catalogs.js |
| openCatalog | 13403 | 68 | — | 0170-catalogs.js |
| localName | 13476 | 8 | — | 0170-catalogs.js |
| catalogRow | 13484 | 39 | — | 0170-catalogs.js |
| syntaxArgs | 13524 | 6 | — | 0170-catalogs.js |
| argSep | 13532 | 1 | — | 0170-catalogs.js |
| syntaxText | 13533 | 9 | — | 0170-catalogs.js |
| functionTemplate | 13544 | 4 | — | 0170-catalogs.js |
| useItem | 13548 | 5 | — | 0170-catalogs.js |
| unitText | 13591 | 5 | — | 0170-catalogs.js |
| loadSugData | 13596 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 13603 | 26 | sugData | 0170-catalogs.js |
| sugContext | 13631 | 16 | — | 0170-catalogs.js |
| lookupUnit | 13647 | 15 | — | 0170-catalogs.js |
| unitsIn | 13664 | 14 | — | 0170-catalogs.js |
| unitNote | 13678 | 1 | — | 0170-catalogs.js |
| conversionChips | 13708 | 13 | — | 0170-catalogs.js |
| nameChips | 13723 | 40 | — | 0170-catalogs.js |
| unitCategory | 13764 | 4 | — | 0170-catalogs.js |
| showSuggest | 13768 | 11 | — | 0170-catalogs.js |
| applySuggest | 13780 | 22 | — | 0170-catalogs.js |
| ARG_WORDS | 13807 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 13849 | 62 | — | 0170-catalogs.js |
| argContext | 13917 | 18 | — | 0170-catalogs.js |
| updateArgHint | 13935 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 13972 | 16 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 14004 | 1 | — | 0180-plot.js |
| topParts | 14006 | 12 | — | 0180-plot.js |
| topEquals | 14019 | 9 | — | 0180-plot.js |
| polarText | 14029 | 1 | — | 0180-plot.js |
| lineItems | 14031 | 28 | — | 0180-plot.js |
| equal2dKey | 14063 | 1 | — | 0180-plot.js |
| equal2dFor | 14064 | 9 | — | 0180-plot.js |
| plotItems | 14073 | 7 | — | 0180-plot.js |
| itemDefines | 14083 | 1 | — | 0180-plot.js |
| boxKind | 14098 | 1 | — | 0180-plot.js |
| tRange | 14100 | 1 | — | 0180-plot.js |
| sampleCurve | 14102 | 28 | — | 0180-plot.js |
| marchCells | 14132 | 48 | — | 0180-plot.js |
| gridAxis | 14180 | 1 | — | 0180-plot.js |
| computeImplicit | 14182 | 50 | — | 0180-plot.js |
| implicitWindow | 14233 | 8 | — | 0180-plot.js |
| shownExpr | 14244 | 1 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 14256 | 1 | — | 0190-sliders.js |
| fkLetters | 14259 | 4 | — | 0190-sliders.js |
| sliderLetters | 14263 | 10 | — | 0190-sliders.js |
| withSliders | 14274 | 4 | — | 0190-sliders.js |
| sliderOf | 14281 | 9 | — | 0190-sliders.js |
| sliderSet | 14290 | 5 | — | 0190-sliders.js |
| sliderValues | 14295 | 5 | — | 0190-sliders.js |
| sliderShown | 14300 | 1 | — | 0190-sliders.js |
| sliderBox | 14303 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 14431 | 22 | — | 0190-sliders.js |
| sliderGif | 14455 | 39 | — | 0190-sliders.js |
| frameWithBand | 14495 | 12 | — | 0190-sliders.js |
| closedCurve | 14509 | 6 | — | 0190-sliders.js |
| selfCrossings | 14521 | 35 | — | 0190-sliders.js |
| crossesItself | 14556 | 40 | — | 0190-sliders.js |
| polarCover | 14605 | 42 | — | 0190-sliders.js |
| overlapShare | 14647 | 38 | — | 0190-sliders.js |
| polarAreaParts | 14687 | 31 | — | 0190-sliders.js |
| curvesBoxOf | 14718 | 1 | — | 0190-sliders.js |
| curveValue | 14719 | 21 | — | 0190-sliders.js |
| curveToolsChanged | 14740 | 23 | — | 0190-sliders.js |
| computeCurves | 14763 | 12 | — | 0190-sliders.js |
| curvesBox | 14776 | 8 | — | 0190-sliders.js |
| drawCurves | 14784 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 14804 | 10 | — | 0190-sliders.js |
| openPlot | 14814 | 213 | — | 0190-sliders.js |
| openPlotWith | 15035 | 30 | — | 0190-sliders.js |
| askEngine | 15070 | 4 | — | 0190-sliders.js |
| askNumber | 15079 | 4 | — | 0190-sliders.js |
| askText | 15085 | 1 | — | 0190-sliders.js |
| withoutC | 15089 | 8 | — | 0190-sliders.js |
| applyPending | 15098 | 45 | — | 0190-sliders.js |
| compute | 15143 | 98 | — | 0190-sliders.js |
| autoView | 15241 | 50 | — | 0190-sliders.js |
| ctlRoom | 15292 | 4 | — | 0190-sliders.js |
| withoutRoom | 15297 | 5 | — | 0190-sliders.js |
| gifRoom | 15303 | 5 | — | 0190-sliders.js |
| niceStep | 15308 | 6 | — | 0190-sliders.js |
| fmt | 15315 | 7 | — | 0190-sliders.js |
| gridValues | 15324 | 8 | — | 0190-sliders.js |
| viewOk | 15333 | 4 | — | 0190-sliders.js |
| draw | 15337 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 15448 | 27 | — | 0190-sliders.js |
| shortValue | 15477 | 10 | — | 0190-sliders.js |
| zoom | 15487 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 15518 | 134 | — | 0190-sliders.js |
| showPoint | 15652 | 22 | — | 0190-sliders.js |
| setItems | 15675 | 29 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 15707 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 15755 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 15756 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 15761 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 15777 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 15781 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 15782 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 15797 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 15826 | 10 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 15840 | 21 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 15865 | 52 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 15927 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 15932 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 15933 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 15935 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 15939 | 10 | — | 0210-integrals-for-lengths-areas.js |
| arcText | 15951 | 13 | — | 0210-integrals-for-lengths-areas.js |
| symText | 15965 | 5 | — | 0210-integrals-for-lengths-areas.js |
| surfaceText | 15971 | 4 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 15980 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 16006 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 16024 | 22 | — | 0210-integrals-for-lengths-areas.js |
| halved | 16048 | 10 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 16060 | 8 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 16069 | 1 | — | 0210-integrals-for-lengths-areas.js |
| nothing | 16072 | 1 | — | 0210-integrals-for-lengths-areas.js |
| trusted | 16074 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 16082 | 14 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 16102 | 22 | — | 0210-integrals-for-lengths-areas.js |
| simpsonTurn | 16125 | 8 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 16133 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 16135 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 16149 | 26 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 16175 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 16177 | 5 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 16183 | 15 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 16198 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 16206 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 16208 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 16228 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 16251 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 16257 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 16264 | 19 | — | 0220-only-where-the-functions.js |
| realIntervals | 16286 | 30 | — | 0220-only-where-the-functions.js |
| fineSamples | 16317 | 4 | — | 0220-only-where-the-functions.js |
| endSamples | 16323 | 6 | — | 0220-only-where-the-functions.js |
| breakIn | 16333 | 31 | — | 0220-only-where-the-functions.js |
| breaksOf | 16365 | 19 | — | 0220-only-where-the-functions.js |
| valuesAt | 16385 | 1 | — | 0220-only-where-the-functions.js |
| smoothAt | 16387 | 9 | — | 0220-only-where-the-functions.js |
| cornerIn | 16397 | 16 | — | 0220-only-where-the-functions.js |
| topIn | 16415 | 7 | — | 0220-only-where-the-functions.js |
| partsAt | 16423 | 5 | — | 0220-only-where-the-functions.js |
| zerosTouched | 16430 | 14 | — | 0220-only-where-the-functions.js |
| intersectParts | 16447 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 16459 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 16472 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 16474 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 16479 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 16485 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 16486 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 16488 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 16489 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 16496 | 8 | — | 0220-only-where-the-functions.js |
| curveRange | 16506 | 6 | — | 0220-only-where-the-functions.js |
| curveOwn | 16514 | 50 | — | 0220-only-where-the-functions.js |
| arcByValues | 16566 | 4 | — | 0220-only-where-the-functions.js |
| roughly | 16571 | 7 | — | 0220-only-where-the-functions.js |
| integralInPieces | 16579 | 12 | — | 0220-only-where-the-functions.js |
| curveLength | 16594 | 29 | — | 0220-only-where-the-functions.js |
| computeLength | 16626 | 63 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 16695 | 65 | — | 0230-area.js |
| syncAreaBox | 16761 | 8 | — | 0230-area.js |
| setAreaOpen | 16771 | 11 | — | 0230-area.js |
| revToggled | 16784 | 11 | — | 0230-area.js |
| revFailed | 16803 | 6 | — | 0230-area.js |
| revLit | 16809 | 1 | — | 0230-area.js |
| revTo3d | 16810 | 25 | — | 0230-area.js |
| revHint | 16837 | 13 | — | 0230-area.js |
| revReady | 16852 | 7 | — | 0230-area.js |
| buildShapes | 16863 | 27 | — | 0230-area.js |
| buildShapes2d | 16890 | 1 | — | 0230-area.js |
| drawShape2d | 16893 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 16905 | 23 | — | 0230-area.js |
| areaG | 16928 | 1 | — | 0230-area.js |
| areaTyped | 16932 | 1 | — | 0230-area.js |
| areaPairChanged | 16933 | 69 | — | 0230-area.js |
| areaEdgeMoved | 17005 | 16 | — | 0230-area.js |
| findCrossings | 17025 | 44 | — | 0230-area.js |
| crossingsOver | 17072 | 12 | — | 0230-area.js |
| niceNumber | 17086 | 14 | — | 0230-area.js |
| short | 17100 | 1 | — | 0230-area.js |
| splitRoots | 17102 | 8 | — | 0230-area.js |
| computeArea | 17113 | 12 | — | 0230-area.js |
| areaNotDrawn | 17126 | 10 | — | 0230-area.js |
| areaKey | 17137 | 4 | — | 0230-area.js |
| showAreaMode | 17141 | 7 | — | 0230-area.js |
| setAreaMode | 17148 | 11 | — | 0230-area.js |
| revealArea | 17160 | 9 | — | 0230-area.js |
| computeAreaOnly | 17170 | 95 | — | 0230-area.js |
| seriesY | 17267 | 11 | — | 0230-area.js |
| drawArea | 17278 | 88 | — | 0230-area.js |
| fmtK | 17367 | 5 | — | 0230-area.js |
| revState | 17373 | 4 | — | 0230-area.js |
| revUndoable | 17377 | 12 | — | 0230-area.js |
| revRestore | 17389 | 7 | — | 0230-area.js |
| revOpen | 17397 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 17416 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 17417 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 17419 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 17424 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 17436 | 1 | — | 0240-solids-of-revolution.js |
| revInside | 17439 | 11 | — | 0240-solids-of-revolution.js |
| revSolve | 17452 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 17467 | 48 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 17516 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 17523 | 5 | — | 0240-solids-of-revolution.js |
| poleEndless | 17530 | 8 | — | 0240-solids-of-revolution.js |
| revIntegral | 17541 | 21 | — | 0240-solids-of-revolution.js |
| areaByPieces | 17564 | 20 | — | 0240-solids-of-revolution.js |
| areaAgrees | 17585 | 12 | — | 0240-solids-of-revolution.js |
| revConst | 17599 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 17609 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 17613 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 17668 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 17670 | 145 | — | 0240-solids-of-revolution.js |
| revSymmetric | 17816 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 17843 | 88 | — | 0240-solids-of-revolution.js |
| buildRevolution | 17934 | 143 | — | 0240-solids-of-revolution.js |
| revPappus | 18080 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 18112 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 18125 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 18141 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 18142 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 18144 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 18156 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 18169 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 18176 | 4 | — | 0240-solids-of-revolution.js |
| radText | 18180 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 18191 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 18397 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 18414 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 18580 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 18598 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 18601 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 18625 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 18645 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 18652 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 18677 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 18690 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 18756 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 18869 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 18904 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 18917 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 18947 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 18969 | 1 | — | 0260-volume.js |
| shapeTo3d | 18971 | 7 | — | 0260-volume.js |
| buildVolume3d | 18978 | 146 | — | 0260-volume.js |
| volumeAuto | 19126 | 10 | — | 0260-volume.js |
| volumeAndSurface | 19138 | 7 | — | 0260-volume.js |
| drawSphere | 19147 | 26 | — | 0260-volume.js |
| clearVolume | 19174 | 8 | — | 0260-volume.js |
| setVolumeShade | 19184 | 15 | — | 0260-volume.js |
| solidNow | 19207 | 7 | — | 0260-volume.js |
| showSolidValues | 19214 | 17 | — | 0260-volume.js |
| solidRefresh | 19232 | 4 | — | 0260-volume.js |
| closeVolumeBox | 19237 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 19244 | 30 | — | 0260-volume.js |
| volumeSetup | 19275 | 10 | — | 0260-volume.js |
| realRegion | 19295 | 10 | — | 0260-volume.js |
| findRealRegion | 19305 | 58 | — | 0260-volume.js |
| signChanges | 19364 | 9 | — | 0260-volume.js |
| polar | 19373 | 1 | — | 0260-volume.js |
| regionExpr | 19376 | 6 | — | 0260-volume.js |
| regionNumeric | 19384 | 10 | — | 0260-volume.js |
| regionDigits | 19395 | 1 | — | 0260-volume.js |
| regionExact | 19401 | 1 | — | 0260-volume.js |
| regionIntegral | 19404 | 8 | — | 0260-volume.js |
| aboutValue | 19413 | 1 | — | 0260-volume.js |
| computeVolume | 19416 | 32 | — | 0260-volume.js |
| encOffer | 19451 | 9 | — | 0260-volume.js |
| computeSurface | 19462 | 71 | — | 0260-volume.js |
| encD | 19556 | 1 | — | 0260-volume.js |
| encGrid | 19558 | 5 | — | 0260-volume.js |
| encParts | 19564 | 22 | — | 0260-volume.js |
| encEdge | 19588 | 14 | — | 0260-volume.js |
| nearSimples | 19603 | 12 | — | 0260-volume.js |
| nearSimple | 19615 | 1 | — | 0260-volume.js |
| shiftSq | 19617 | 1 | — | 0260-volume.js |
| encValues | 19619 | 1 | — | 0260-volume.js |
| encRound | 19621 | 39 | — | 0260-volume.js |
| encRect | 19662 | 33 | — | 0260-volume.js |
| encSum | 19697 | 28 | — | 0260-volume.js |
| encNumeric | 19727 | 6 | — | 0260-volume.js |
| encText | 19734 | 12 | — | 0260-volume.js |
| encExpr | 19748 | 13 | — | 0260-volume.js |
| encIntegral | 19763 | 20 | — | 0260-volume.js |
| encRegion | 19786 | 34 | — | 0260-volume.js |
| computeEnclosed | 19821 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 19911 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 19912 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 19925 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 19937 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 19958 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 19960 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 20060 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 20133 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 20150 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 20150 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 20152 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 20160 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 20175 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 20183 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 20189 | 33 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 20224 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 20234 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 20246 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 20330 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 20336 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 20345 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 20424 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 20426 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 20435 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 20460 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 20491 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 20557 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 20577 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 20590 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 20601 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 20602 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 20608 | 1 | — | 0280-samples-for-the-graphs.js |
| lifeNum | 20666 | 1 | — | 0280-samples-for-the-graphs.js |
| bigCash | 20667 | 1 | — | 0280-samples-for-the-graphs.js |
| smallCash | 20667 | 1 | — | 0280-samples-for-the-graphs.js |
| saved | 20668 | 1 | — | 0280-samples-for-the-graphs.js |
| monthly | 20669 | 1 | — | 0280-samples-for-the-graphs.js |
| braked | 20670 | 1 | — | 0280-samples-for-the-graphs.js |
| dayHours | 20671 | 1 | — | 0280-samples-for-the-graphs.js |
| graphCards | 20708 | 13 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 20722 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 20723 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 20729 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 20753 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 20762 | 22 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 20797 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 20804 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 20807 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 20814 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 20832 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 20839 | 18 | — | 0290-3d-plot-1.js |
| keptLines | 20867 | 6 | — | 0290-3d-plot-1.js |
| viridis | 20874 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 20879 | 1 | — | 0290-3d-plot-1.js |
| build3d | 20880 | 189 | — | 0290-3d-plot-1.js |
| zRange3d | 21070 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 21083 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 21133 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 21141 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 21157 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 21191 | 16 | — | 0290-3d-plot-1.js |
| realHost | 21209 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 21210 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 21217 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 21223 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 21235 | 5 | — | 0290-3d-plot-1.js |
| openReal | 21240 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 21255 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 21274 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 21295 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 21345 | 10 | — | 0290-3d-plot-1.js |
| labText | 21356 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 21359 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 21360 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 21371 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 21386 | 4 | — | 0290-3d-plot-1.js |
| startFill | 21391 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 21410 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 21425 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 21454 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 21456 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 21458 | 1 | — | 0290-3d-plot-1.js |
| digits | 21460 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 21470 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 21474 | 5 | — | 0290-3d-plot-1.js |
| digRound | 21481 | 29 | — | 0290-3d-plot-1.js |
| digText | 21511 | 8 | — | 0290-3d-plot-1.js |
| digPic | 21520 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 21522 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 21524 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 21528 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 21540 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 21620 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 21629 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 21645 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 21652 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 21825 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 21852 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 21881 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 21902 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 21914 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 21927 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 21940 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 21998 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 22001 | 12 | — | 0290-3d-plot-1.js |
| specRims | 22030 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 22108 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 22139 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 22180 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 22225 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 22232 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 22238 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 22247 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 22252 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 22258 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 22259 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 22260 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 22264 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 22265 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 22266 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 22274 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 22326 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 22350 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 22407 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 22437 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 22470 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 22494 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 22501 | 58 | — | 0300-3d-plot-2.js |
| smoothStep | 22560 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 22567 | 177 | — | 0300-3d-plot-2.js |
| matLook | 22778 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 22797 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 22840 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 22843 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 22844 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 22846 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 22850 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 22856 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 22971 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 23020 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 23040 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 23175 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 23188 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 23245 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 23366 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 23531 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 23574 | 196 | EXPT | 0310-3d-plot-3.js |
| startGrow | 23775 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 23796 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 23798 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 23809 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 23828 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 23859 | 1 | — | 0310-3d-plot-3.js |
| pp | 23861 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 23864 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 23871 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 23881 | 5 | — | 0310-3d-plot-3.js |
| earClip | 23888 | 32 | — | 0310-3d-plot-3.js |
| revolve | 23926 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 23966 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 23974 | 5 | — | 0310-3d-plot-3.js |
| extrude | 23981 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 24011 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 24013 | 5 | — | 0310-3d-plot-3.js |
| headPts | 24020 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 24037 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 24051 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 24126 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 24241 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 24311 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 24340 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 24393 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 24418 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 24477 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 24489 | 251 | — | 0310-3d-plot-3.js |
| modelData | 24741 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 24745 | 786 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 25532 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 25545 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 25566 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 25597 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 25817 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 25818 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 25820 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 25829 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 25830 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 25832 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 25835 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 25836 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 25842 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 25853 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 25854 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 25867 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 25900 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 25914 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 25934 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 25957 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 25981 | 17 | — | 0330-shapes-area-length-volume.js |
| carlsonG | 26001 | 16 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 26018 | 4 | — | 0330-shapes-area-length-volume.js |
| geoNumber | 26023 | 4 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 26029 | 12 | — | 0330-shapes-area-length-volume.js |
| ellipsePerimeterNum | 26043 | 1 | — | 0330-shapes-area-length-volume.js |
| thinEllipse | 26044 | 10 | — | 0330-shapes-area-length-volume.js |
| tankTop | 26061 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 26087 | 11 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 26101 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 26125 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 26138 | 24 | — | 0330-shapes-area-length-volume.js |
| openShapes | 26165 | 533 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 26708 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 26714 | 1 | — | 0340-solid-from-a-profile.js |
| pfRises | 26718 | 1 | — | 0340-solid-from-a-profile.js |
| pfDec | 26719 | 1 | — | 0340-solid-from-a-profile.js |
| pfFrom | 26720 | 5 | — | 0340-solid-from-a-profile.js |
| pfPoints | 26726 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 26745 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 26803 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 26807 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 26813 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 26821 | 13 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 26834 | 202 | — | 0340-solid-from-a-profile.js |
| openStlSheet | 27039 | 50 | sheetResolve | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 27096 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 27099 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 27102 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 27103 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 27104 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 27130 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 27137 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 27149 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 27158 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 27178 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 27201 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 27207 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 27211 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 27230 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 27268 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 27312 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 27346 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 27348 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 27349 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 27355 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 27357 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 27369 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 27382 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 27394 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 27405 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 27424 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 27437 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 27459 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 27466 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 27478 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 27483 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 27528 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 27556 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 27571 | 35 | — | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 27619 | 247 | — | 0370-volume-from-measured-values.js |
| showSphere | 27867 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 27892 | 14 | — | 0380-user-definitions.js |
| noteNames | 27907 | 10 | — | 0380-user-definitions.js |
| saveDefinition | 27926 | 8 | — | 0380-user-definitions.js |
| noArgument | 27935 | 1 | — | 0380-user-definitions.js |
| savedForm | 27937 | 5 | — | 0380-user-definitions.js |
| defineAgain | 27942 | 30 | — | 0380-user-definitions.js |
| renameDef | 27976 | 9 | — | 0380-user-definitions.js |
| keepSaved | 27987 | 5 | — | 0380-user-definitions.js |
| defsNow | 28025 | 4 | — | 0380-user-definitions.js |
| definitionBack | 28031 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 28047 | 1 | — | 0380-user-definitions.js |
| openDefs | 28048 | 154 | — | 0380-user-definitions.js |
| updateVarsBtn | 28203 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 28211 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 28230 | 9 | — | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 28258 | 1 | — | 0400-history-search-selection.js |
| foundLines | 28268 | 1 | — | 0400-history-search-selection.js |
| selectFound | 28269 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 28278 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 28289 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 28299 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 28343 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 28364 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 28376 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 28389 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 28402 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 28403 | 28 | — | 0400-history-search-selection.js |
| selKey | 28436 | 1 | — | 0400-history-search-selection.js |
| selJudge | 28437 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 28461 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 28486 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 28494 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 28523 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 28531 | 12 | — | 0400-history-search-selection.js |
| selMore | 28543 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 28616 | 5 | — | 0400-history-search-selection.js |
| copySelected | 28621 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 28633 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 28634 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 28650 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 28659 | 24 | — | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 28689 | 12 | — | 0410-memory-keys.js |
| memDecimal | 28703 | 7 | — | 0410-memory-keys.js |
| showMemory | 28710 | 10 | — | 0410-memory-keys.js |
| memOp | 28726 | 18 | memory | 0410-memory-keys.js |
| unitNow | 28745 | 1 | — | 0410-memory-keys.js |
| memRecall | 28754 | 3 | — | 0410-memory-keys.js |
| memAdd | 28759 | 28 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS_231 | 28829 | 14 | — | 0420-what-is-new.js |
| NEWS_23 | 28843 | 17 | — | 0420-what-is-new.js |
| NEWS_221 | 28860 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 28865 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 28882 | 9 | — | 0420-what-is-new.js |
| newsOlder | 28892 | 5 | — | 0420-what-is-new.js |
| CARDS | 28899 | 7 | — | 0420-what-is-new.js |
| tryTextbook | 28907 | 5 | — | 0420-what-is-new.js |
| closeNews | 28914 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 28915 | 29 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 28959 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 28982 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 28983 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 28986 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 28997 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 28999 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 29028 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 29038 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 29043 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 29052 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 29102 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 29104 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 29120 | 6 | — | 0430-display-digits-per-screen.js |
| ruleDigits | 29130 | 7 | — | 0430-display-digits-per-screen.js |
| digitsMark | 29140 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| leastWhy | 29148 | 1 | — | 0430-display-digits-per-screen.js |
| fmtDigits | 29150 | 13 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 29171 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 29193 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 29211 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 29220 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 29237 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 29240 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 29246 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 29255 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 29265 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 29276 | 22 | — | 0430-display-digits-per-screen.js |
| roundedResult | 29301 | 4 | — | 0430-display-digits-per-screen.js |
| roundedSigns | 29305 | 5 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 29312 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 29333 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 29334 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 29348 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 29354 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 29360 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 29375 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 29479 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 29486 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 29514 | 4 | — | 0440-everyday-calculations.js |
| readBox | 29520 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 29529 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 29536 | 4 | — | 0440-everyday-calculations.js |
| quotNum | 29543 | 1 | — | 0440-everyday-calculations.js |
| monthsOf | 29545 | 1 | — | 0440-everyday-calculations.js |
| decOf | 29551 | 3 | — | 0440-everyday-calculations.js |
| decShown | 29556 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 29561 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 29562 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 29563 | 7 | — | 0440-everyday-calculations.js |
| numBox | 29572 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 29577 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 29588 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 29595 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 29619 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 29622 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 29639 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 29670 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 29677 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 29680 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 29683 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 29687 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 29698 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 29717 | 220 | — | 0440-everyday-calculations.js |
| showTable | 29939 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 29956 | 1 | — | 0440-everyday-calculations.js |
| csvText | 29958 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 29966 | 3 | — | 0440-everyday-calculations.js |
| linesOfCsv | 29970 | 7 | — | 0440-everyday-calculations.js |
| csvKeys | 29977 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 29986 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 29993 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 30000 | 14 | — | 0440-everyday-calculations.js |
| ROUNDING | 30023 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 30024 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 30028 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 30040 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 30054 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 30116 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 30149 | 79 | — | 0440-everyday-calculations.js |
| splitExact | 30236 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 30249 | 32 | — | 0440-everyday-calculations.js |
| fxOf | 30286 | 1 | — | 0440-everyday-calculations.js |
| fxMul | 30288 | 1 | — | 0440-everyday-calculations.js |
| fxPow | 30290 | 1 | — | 0440-everyday-calculations.js |
| fxRoot12 | 30293 | 6 | — | 0440-everyday-calculations.js |
| bigMoney | 30300 | 1 | — | 0440-everyday-calculations.js |
| grown | 30303 | 1 | — | 0440-everyday-calculations.js |
| openLoanTool | 30305 | 76 | — | 0440-everyday-calculations.js |
| yearLabel | 30384 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 30386 | 33 | — | 0440-everyday-calculations.js |
| investLine | 30425 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 30432 | 1 | — | 0445-everyday-calculations-2.js |
| money | 30434 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 30435 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 30437 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 30437 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 30439 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 30441 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 30444 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 30448 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 30448 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 30450 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 30451 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 30452 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 30454 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 30456 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 30469 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 30473 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 30474 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 30478 | 57 | — | 0445-everyday-calculations-2.js |
| buyLine | 30537 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 30547 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 30557 | 92 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 30655 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 30729 | 47 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 30778 | 76 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 30855 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 30899 | 10 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 30909 | 56 | — | 0445-everyday-calculations-2.js |
| eraOf | 30969 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 30976 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 30978 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 30998 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 30999 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 31000 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 31002 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 31005 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 31006 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 31052 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 31067 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 31071 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 31077 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 31083 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| CONV_KINDS | 31130 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 31146 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 31148 | 5 | — | 0460-statistics-1.js |
| statNum | 31154 | 12 | — | 0460-statistics-1.js |
| statNumAll | 31169 | 5 | — | 0460-statistics-1.js |
| statVal | 31178 | 4 | — | 0460-statistics-1.js |
| statPlain | 31190 | 3 | — | 0460-statistics-1.js |
| statTextTo | 31201 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 31213 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 31225 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 31238 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 31245 | 4 | — | 0460-statistics-1.js |
| statMedian | 31255 | 1 | — | 0460-statistics-1.js |
| statSum | 31259 | 5 | — | 0460-statistics-1.js |
| statOne | 31265 | 17 | — | 0460-statistics-1.js |
| allSame | 31285 | 1 | — | 0460-statistics-1.js |
| statLine | 31288 | 17 | — | 0460-statistics-1.js |
| statR2 | 31307 | 10 | — | 0460-statistics-1.js |
| statModels | 31318 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 31435 | 5 | — | 0460-statistics-1.js |
| noteAmount | 31449 | 1 | — | 0460-statistics-1.js |
| notePut | 31450 | 1 | — | 0460-statistics-1.js |
| noteSum | 31451 | 1 | — | 0460-statistics-1.js |
| noteExpand | 31452 | 21 | — | 0460-statistics-1.js |
| slipKey | 31501 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 31503 | 155 | — | 0460-statistics-1.js |
| importDecode | 31673 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 31691 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 31712 | 7 | — | 0460-statistics-1.js |
| importParse | 31720 | 33 | — | 0460-statistics-1.js |
| importFailText | 31753 | 11 | — | 0460-statistics-1.js |
| messageSheet | 31766 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 31781 | 74 | statImport | 0460-statistics-1.js |
| openImportFile | 31857 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 31881 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 31887 | 2 | — | 0460-statistics-1.js |
| noteWord | 31891 | 1 | — | 0460-statistics-1.js |
| noteUses | 31893 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 31907 | 684 | statImport | 0460-statistics-1.js |
| statLgamma | 32596 | 9 | — | 0470-statistics-2.js |
| DISTS | 32606 | 7 | — | 0470-statistics-2.js |
| distCheck | 32615 | 7 | — | 0470-statistics-2.js |
| distPdf | 32623 | 14 | — | 0470-statistics-2.js |
| distMoments | 32658 | 7 | — | 0470-statistics-2.js |
| distRange | 32665 | 8 | — | 0470-statistics-2.js |
| distExpr | 32679 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 32696 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 32739 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 32767 | 15 | — | 0470-statistics-2.js |
| niceTicks | 32783 | 8 | — | 0470-statistics-2.js |
| tickNum | 32791 | 1 | — | 0470-statistics-2.js |
| binStep | 32795 | 10 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 32806 | 1 | — | 0470-statistics-2.js |
| fitLocked | 32808 | 1 | — | 0470-statistics-2.js |
| statsNow | 32814 | 1 | — | 0470-statistics-2.js |
| statsWith | 32821 | 7 | — | 0470-statistics-2.js |
| statOneDec | 32833 | 20 | — | 0470-statistics-2.js |
| statSqrt | 32856 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 32870 | 747 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| fuelAsk | 33621 | 4 | — | 0470-statistics-2.js |
| fuelQuot | 33627 | 5 | — | 0470-statistics-2.js |
| unitKind | 33645 | 1 | — | 0470-statistics-2.js |
| convUnits | 33648 | 1 | — | 0470-statistics-2.js |
| unitShort | 33650 | 1 | — | 0470-statistics-2.js |
| unitName | 33652 | 1 | — | 0470-statistics-2.js |
| unitMeasures | 33654 | 1 | — | 0470-statistics-2.js |
| unitKindName | 33655 | 1 | — | 0470-statistics-2.js |
| unitGroup | 33657 | 1 | — | 0470-statistics-2.js |
| unitBeside | 33659 | 4 | — | 0470-statistics-2.js |
| plainText | 33669 | 1 | — | 0470-statistics-2.js |
| currencyPlaces | 33671 | 6 | — | 0470-statistics-2.js |
| currencySign | 33678 | 6 | — | 0470-statistics-2.js |
| unitFlag | 33685 | 1 | — | 0470-statistics-2.js |
| usualUnits | 33687 | 2 | — | 0470-statistics-2.js |
| lastUnits | 33690 | 1 | — | 0470-statistics-2.js |
| unitParts | 33692 | 13 | — | 0470-statistics-2.js |
| unitWords | 33706 | 1 | — | 0470-statistics-2.js |
| unitFind | 33708 | 21 | — | 0470-statistics-2.js |
| pickUnit | 33730 | 33 | — | 0470-statistics-2.js |
| openConverter | 33765 | 5 | — | 0470-statistics-2.js |
| convertPane | 33777 | 6 | — | 0470-statistics-2.js |
| buildConverter | 33784 | 255 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 34245 | 1 | — | 0480-tools-1.js |
| toolMatches | 34246 | 6 | — | 0480-tools-1.js |
| toolTexts | 34257 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 34270 | 1 | — | 0480-tools-1.js |
| loadIT0 | 34279 | 4 | — | 0480-tools-1.js |
| toolMoment | 34288 | 1 | — | 0480-tools-1.js |
| toolCopy | 34289 | 1 | — | 0480-tools-1.js |
| toolKeep | 34290 | 1 | — | 0480-tools-1.js |
| toolMemo | 34292 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 34293 | 1 | — | 0480-tools-1.js |
| itApi | 34294 | 8 | — | 0480-tools-1.js |
| loadCAD | 34303 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 34309 | 4 | — | 0480-tools-1.js |
| cadApi | 34313 | 12 | — | 0480-tools-1.js |
| openCAD | 34325 | 4 | — | 0480-tools-1.js |
| pickCad | 34331 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 34356 | 8 | — | 0480-tools-1.js |
| cadArrived | 34364 | 26 | — | 0480-tools-1.js |
| loadAR | 34391 | 1 | — | 0480-tools-1.js |
| loadAR0 | 34394 | 4 | — | 0480-tools-1.js |
| arApi | 34400 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 34407 | 3 | — | 0480-tools-1.js |
| loadTech | 34413 | 4 | — | 0480-tools-1.js |
| jsonOf | 34417 | 1 | — | 0480-tools-1.js |
| techApi | 34418 | 23 | — | 0480-tools-1.js |
| openTech | 34441 | 3 | — | 0480-tools-1.js |
| openToolLine | 34445 | 1 | — | 0480-tools-1.js |
| itKindOf | 34450 | 17 | — | 0480-tools-1.js |
| itWork | 34467 | 4 | — | 0480-tools-1.js |
| itPreview | 34472 | 8 | — | 0480-tools-1.js |
| itCommit | 34481 | 13 | — | 0480-tools-1.js |
| updateItBand | 34497 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 34513 | 3 | — | 0480-tools-1.js |
| useTool | 34516 | 11 | — | 0480-tools-1.js |
| toolRow | 34527 | 5 | — | 0480-tools-1.js |
| openTools | 34532 | 57 | — | 0480-tools-1.js |
| PH_CATS | 34598 | 2 | — | 0480-tools-1.js |
| PV | 34601 | 23 | — | 0480-tools-1.js |
| PHYS | 34626 | 146 | — | 0480-tools-1.js |
| sigDigits | 34773 | 8 | — | 0480-tools-1.js |
| sigRound | 34785 | 17 | — | 0480-tools-1.js |
| unitShow | 34803 | 1 | — | 0480-tools-1.js |
| supNum | 34804 | 1 | — | 0480-tools-1.js |
| unitDim | 34807 | 8 | — | 0480-tools-1.js |
| closedExpr | 34818 | 1 | — | 0480-tools-1.js |
| physValue | 34819 | 16 | — | 0480-tools-1.js |
| physParse | 34836 | 6 | — | 0480-tools-1.js |
| physAsk | 34855 | 1 | — | 0480-tools-1.js |
| physGate | 34857 | 21 | — | 0480-tools-1.js |
| physSolve | 34878 | 52 | — | 0480-tools-1.js |
| openPhysicsTool | 34930 | 189 | — | 0480-tools-1.js |
| PR_UNITS | 35127 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 35128 | 1 | — | 0480-tools-1.js |
| prRng | 35131 | 5 | — | 0480-tools-1.js |
| prGcd | 35136 | 1 | — | 0480-tools-1.js |
| prQ | 35137 | 1 | — | 0480-tools-1.js |
| prQtext | 35138 | 1 | — | 0480-tools-1.js |
| prPoly | 35141 | 9 | — | 0480-tools-1.js |
| prMake | 35151 | 75 | — | 0480-tools-1.js |
| prSteps | 35227 | 1 | — | 0480-tools-1.js |
| prAsk | 35228 | 6 | — | 0480-tools-1.js |
| prAnswer | 35235 | 8 | — | 0480-tools-1.js |
| prParts | 35244 | 7 | — | 0480-tools-1.js |
| prJudge | 35252 | 23 | — | 0480-tools-1.js |
| prHint | 35276 | 11 | — | 0480-tools-1.js |
| prRedo | 35287 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 35288 | 1 | — | 0480-tools-1.js |
| prRedoDel | 35289 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 35293 | 2 | — | 0480-tools-1.js |
| prIsIT | 35295 | 1 | — | 0480-tools-1.js |
| prSub | 35296 | 1 | — | 0480-tools-1.js |
| prGroup4 | 35297 | 1 | — | 0480-tools-1.js |
| prMakeIT | 35298 | 76 | — | 0480-tools-1.js |
| prAskIT | 35374 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 35400 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 35412 | 18 | — | 0480-tools-1.js |
| prHintIT | 35431 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 35459 | 32 | — | 0480-tools-1.js |
| itGoName | 35607 | 6 | — | 0490-tools-2.js |
| itGo | 35613 | 4 | — | 0490-tools-2.js |
| itIndexInto | 35618 | 23 | — | 0490-tools-2.js |
| openITIndex | 35641 | 12 | — | 0490-tools-2.js |
| prPrintPage | 35655 | 13 | — | 0490-tools-2.js |
| prPrint | 35668 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 35678 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 35788 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 35872 | 1 | — | 0490-tools-2.js |
| cardOf | 35881 | 1 | — | 0490-tools-2.js |
| levelName | 35882 | 1 | — | 0490-tools-2.js |
| openLearn | 35883 | 30 | — | 0490-tools-2.js |
| cardGraph | 35914 | 37 | — | 0490-tools-2.js |
| cardExample | 35955 | 18 | — | 0490-tools-2.js |
| cardSection | 35973 | 1 | — | 0490-tools-2.js |
| symLearned | 35990 | 1 | — | 0490-tools-2.js |
| symDictInto | 35991 | 25 | — | 0490-tools-2.js |
| symExample | 36020 | 7 | — | 0490-tools-2.js |
| symSlider | 36028 | 28 | — | 0490-tools-2.js |
| openSymCard | 36057 | 25 | — | 0490-tools-2.js |
| openSymPractice | 36084 | 33 | — | 0490-tools-2.js |
| openCard | 36118 | 34 | — | 0490-tools-2.js |
| autoArgs | 36153 | 1 | — | 0490-tools-2.js |
| openAutoCard | 36154 | 27 | — | 0490-tools-2.js |
| keyWhere | 36185 | 8 | — | 0490-tools-2.js |
| howShown | 36193 | 1 | — | 0490-tools-2.js |
| howGo | 36194 | 1 | — | 0490-tools-2.js |
| howRow | 36195 | 9 | — | 0490-tools-2.js |
| cardForLine | 36205 | 24 | — | 0490-tools-2.js |
| cardKeys | 36230 | 1 | — | 0490-tools-2.js |
| cardHow | 36235 | 7 | — | 0490-tools-2.js |
| lsE | 36243 | 1 | — | 0490-tools-2.js |
| lsS | 36244 | 1 | — | 0490-tools-2.js |
| ownText | 36246 | 1 | — | 0490-tools-2.js |
| lessonFill | 36257 | 10 | — | 0490-tools-2.js |
| prHow | 36269 | 1 | — | 0490-tools-2.js |
| unitSheet | 36272 | 10 | — | 0490-tools-2.js |
| newestLine | 36285 | 1 | — | 0490-tools-2.js |
| openToolId | 36286 | 1 | — | 0490-tools-2.js |
| open3dTry | 36287 | 7 | — | 0490-tools-2.js |
| needLine | 36294 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 36295 | 36 | — | 0490-tools-2.js |
| openAppCard | 36331 | 9 | — | 0490-tools-2.js |
| ownFormulas | 36350 | 4 | — | 0490-tools-2.js |
| openAreaTool | 36355 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 36363 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 36375 | 8 | — | 0500-lists.js |
| openLists | 36383 | 6 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 36407 | 2 | — | 0510-result-actions.js |
| copyActs | 36409 | 1 | — | 0510-result-actions.js |
| valueSheet | 36410 | 6 | — | 0510-result-actions.js |
| resultSheet | 36424 | 11 | — | 0510-result-actions.js |
| shownToEngine | 36437 | 7 | — | 0510-result-actions.js |
| keepResult | 36452 | 8 | — | 0510-result-actions.js |
| keepResultLine | 36462 | 51 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 36638 | 208 | S, lastSaved | 0520-settings.js |
| settingsChanged | 36846 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| chipNeeded | 36888 | 1 | — | 0520-settings.js |
| updateChips | 36889 | 12 | — | 0520-settings.js |
| fitBar | 36909 | 6 | — | 0520-settings.js |
| fitEntry | 36934 | 27 | — | 0520-settings.js |
| fieldInSight | 36963 | 6 | — | 0520-settings.js |
| setPrecisionNow | 36973 | 10 | — | 0520-settings.js |
| precisionOther | 36984 | 6 | — | 0520-settings.js |
| cycle | 36990 | 7 | — | 0520-settings.js |
| quickNow | 37001 | 1 | — | 0520-settings.js |
| quickSheet | 37002 | 21 | sheetResolve | 0520-settings.js |
| setQuick | 37024 | 6 | — | 0520-settings.js |
| saveSettings | 37035 | 7 | lastSaved | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 37053 | 5 | — | 0530-about.js |
| shareApp | 37059 | 6 | — | 0530-about.js |
| sendFeedback | 37067 | 9 | — | 0530-about.js |
| openAbout | 37076 | 51 | — | 0530-about.js |
| loadLicenses | 37128 | 10 | — | 0530-about.js |
| openLicenses | 37138 | 25 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 37167 | 1 | — | 0540-pro.js |
| proPrompt | 37173 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 37210 | 5 | — | 0540-pro.js |
| openTerms | 37218 | 1 | — | 0540-pro.js |
| cautionLine | 37224 | 4 | — | 0540-pro.js |
| joinSentences | 37229 | 4 | — | 0540-pro.js |
| PRO_FIXED | 37234 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 37246 | 1 | — | 0540-pro.js |
| PRO_LINE | 37248 | 24 | — | 0540-pro.js |
| PRO_INFO | 37273 | 32 | — | 0540-pro.js |
| proFeatures | 37309 | 7 | — | 0540-pro.js |
| proIco | 37339 | 6 | — | 0540-pro.js |
| freeFeatures | 37346 | 6 | — | 0540-pro.js |
| openPro | 37352 | 7 | — | 0540-pro.js |
| proStrip | 37363 | 18 | — | 0540-pro.js |
| fillPro | 37381 | 78 | — | 0540-pro.js |
| buyPro | 37459 | 4 | — | 0540-pro.js |
| restorePro | 37463 | 5 | — | 0540-pro.js |
| proChanged | 37469 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 37485 | 30 | — | 0550-export.js |
| plainNumber | 37520 | 4 | — | 0550-export.js |
| clearHistImport | 37532 | 4 | histImport | 0550-export.js |
| importHistory | 37536 | 6 | histImport | 0550-export.js |
| csvContext | 37557 | 6 | — | 0550-export.js |
| readContext | 37563 | 13 | — | 0550-export.js |
| mapSnapshot | 37576 | 1 | — | 0550-export.js |
| fitFormOk | 37581 | 1 | — | 0550-export.js |
| histArith | 37582 | 1 | — | 0550-export.js |
| histValueOk | 37583 | 1 | — | 0550-export.js |
| saysExact | 37586 | 1 | — | 0550-export.js |
| keptValueOk | 37587 | 1 | — | 0550-export.js |
| histDec | 37595 | 1 | — | 0550-export.js |
| histKindCell | 37603 | 1 | — | 0550-export.js |
| histValueCell | 37611 | 1 | — | 0550-export.js |
| histSolFits | 37614 | 9 | — | 0550-export.js |
| histValueFits | 37626 | 21 | — | 0550-export.js |
| histToolFromFile | 37651 | 15 | — | 0550-export.js |
| exprForm | 37670 | 1 | — | 0550-export.js |
| histKeyExpr | 37671 | 1 | — | 0550-export.js |
| histFromComma | 37673 | 7 | — | 0550-export.js |
| histFromFile | 37684 | 6 | — | 0550-export.js |
| histExprFromFile | 37693 | 4 | — | 0550-export.js |
| histMinute | 37699 | 1 | — | 0550-export.js |
| histFileSame | 37712 | 23 | — | 0550-export.js |
| histAnswerKey | 37738 | 6 | — | 0550-export.js |
| histSameLine | 37747 | 2 | — | 0550-export.js |
| renumberRead | 37753 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 37768 | 6 | — | 0550-export.js |
| parseHistoryFile | 37775 | 94 | — | 0550-export.js |
| histCsvKey | 37894 | 1 | — | 0550-export.js |
| readHistoryFile | 37903 | 85 | histPinned | 0550-export.js |
| historyFileText | 37992 | 1 | — | 0550-export.js |
| exportHistory | 37995 | 18 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 38019 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 38024 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 38032 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 38042 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 38048 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 38057 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 38075 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 38105 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 38128 | 7 | — | 0560-quick-ways-into-the.js |
| saveText | 38140 | 11 | savingWhat | 0560-quick-ways-into-the.js |
| fileSaved | 38151 | 15 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 38189 | 7 | — | 0570-back-pause.js |
| resetKeys | 38200 | 5 | — | 0570-back-pause.js |
| resetSheet | 38205 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 38230 | 12 | — | 0570-back-pause.js |
| undoReady | 38244 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 38248 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 38250 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 38253 | 7 | — | 0570-back-pause.js |
| resetAll | 38260 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 38290 | 5 | — | 0570-back-pause.js |
| putBackDefs | 38299 | 23 | — | 0570-back-pause.js |
| defsOf | 38322 | 1 | — | 0570-back-pause.js |
| namesGone | 38324 | 10 | — | 0570-back-pause.js |
| putBackLater | 38337 | 7 | — | 0570-back-pause.js |
| lostSheet | 38346 | 10 | — | 0570-back-pause.js |
| resetUndo | 38356 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 38417 | 7 | — | 0570-back-pause.js |
| backupPartOf | 38426 | 4 | — | 0570-back-pause.js |
| plainObj | 38430 | 1 | — | 0570-back-pause.js |
| keptInner | 38432 | 1 | — | 0570-back-pause.js |
| nameOk | 38434 | 1 | — | 0570-back-pause.js |
| textOk | 38435 | 1 | — | 0570-back-pause.js |
| defVarOk | 38436 | 1 | — | 0570-back-pause.js |
| defFuncOk | 38437 | 1 | — | 0570-back-pause.js |
| symIdsOk | 38440 | 2 | — | 0570-back-pause.js |
| backupValue | 38443 | 57 | — | 0570-back-pause.js |
| backupCheck | 38503 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 38552 | 4 | — | 0570-back-pause.js |
| utf8Size | 38577 | 10 | — | 0570-back-pause.js |
| megabytes | 38587 | 1 | — | 0570-back-pause.js |
| groupedInt | 38588 | 1 | — | 0570-back-pause.js |
| backupOver | 38590 | 35 | — | 0570-back-pause.js |
| backupData | 38626 | 24 | — | 0570-back-pause.js |
| backupExport | 38650 | 31 | — | 0570-back-pause.js |
| backupSaved | 38682 | 12 | — | 0570-back-pause.js |
| backupImportPick | 38696 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 38714 | 13 | — | 0570-back-pause.js |
| backupArrived | 38728 | 7 | — | 0570-back-pause.js |
| backupSheet | 38736 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 38766 | 1 | — | 0570-back-pause.js |
| defineEach | 38768 | 13 | — | 0570-back-pause.js |
| backupApply | 38781 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 38832 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 38833 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 38866 | 3 | — | 0580-boot.js |
| activeSkin | 38869 | 1 | — | 0580-boot.js |
| skinFace | 38871 | 6 | — | 0580-boot.js |
| openSettingAt | 38878 | 8 | — | 0580-boot.js |
| openThemes | 38887 | 5 | — | 0580-boot.js |
| closeSkinTip | 38897 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 38898 | 21 | skinTip | 0580-boot.js |
| tellBars | 38922 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 38932 | 7 | — | 0580-boot.js |
| addKeyHint | 38940 | 4 | — | 0580-boot.js |
| syncKeyHints | 38944 | 6 | — | 0580-boot.js |
| fitKeyHints | 38952 | 13 | — | 0580-boot.js |
| applyTheme | 38966 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 38997 | 18 | ratesTime | 0580-boot.js |
| localizeStatic | 39022 | 19 | — | 0580-boot.js |
| chooseLanguage | 39044 | 5 | — | 0580-boot.js |
| langAutoLabel | 39050 | 5 | — | 0580-boot.js |
| langAutoNote | 39055 | 1 | — | 0580-boot.js |
| setLanguage | 39056 | 25 | — | 0580-boot.js |
| boot | 39105 | 29 | — | 0580-boot.js |
| startupMark | 39139 | 8 | — | 0580-boot.js |
| startEngine | 39147 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
