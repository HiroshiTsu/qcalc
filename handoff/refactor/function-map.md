# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 39,303、ページの関数の一番上の関数 1,804、共有の変数（let）123。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 24776 | 786 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 32953 | 750 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 31971 | 685 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 26196 | 533 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5759 | 270 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| buildConverter | 33870 | 258 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| modelOverlay | 24520 | 251 | 3D plot | 0310-3d-plot-3.js |
| openSections | 27650 | 247 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| simpleTool | 29774 | 220 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openPlot | 14845 | 213 | sliders (1.15.0) | 0190-sliders.js |
| openSettings | 36727 | 208 | settings | 0520-settings.js |
| curveSolidShape | 18228 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 26865 | 202 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 23605 | 196 | 3D plot | 0310-3d-plot-3.js |
| openWhole | 9733 | 191 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 20911 | 189 | 3D plot | 0290-3d-plot-1.js |
| openPhysicsTool | 35019 | 189 | tools | 0480-tools-1.js |
| surfacePaint | 22598 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 21683 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 18451 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| applyHistEdit | 12248 | 161 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| liquidMesh | 23397 | 161 | 3D plot | 0300-3d-plot-2.js |
| notePasteRead | 31564 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 28079 | 154 | user definitions | 0380-user-definitions.js |
| buildVolume3d | 19015 | 146 | volume (3D graph) | 0260-volume.js |
| PHYS | 34715 | 146 | tools | 0480-tools-1.js |
| revShells | 17707 | 145 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| buildRevolution | 17971 | 143 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| casTry | 5058 | 142 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| setupPlotGestures | 15549 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 12418 | 20 | 18 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1888 | 7 | 10 | addToolLine, commitWork, keepResultLine, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2883 | 17 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| histNo | 1709 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 11475 | 40 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1895 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2388 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| ratesTime | 28260 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 8848 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2850 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 28373 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 31843 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1892 | 57 | 2 | keepLine, releaseKept |
| histSel | 1869 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1897 | 8 | 2 | liveCell, liveCellOff |
| page | 2179 | 8 | 2 | setPage, settingsChanged |
| sugData | 13587 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1871 | 5 | 2 | memAdd, memOp |
| backupTip | 38924 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1869 | 4 | 2 | closeNews, showNews |
| fromBand | 1898 | 4 | 2 | hideFromBand, showFromBand |
| committing | 5681 | 4 | 2 | commit, commitWork |
| stopping | 5681 | 4 | 2 | commit, commitWork |
| ansLater | 569 | 3 | 2 | ansAgain, ansBack |
| skinTip | 38989 | 3 | 2 | closeSkinTip, maybeSkinTip |
| toastTimer | 347 | 2 | 2 | hideToast, toast |
| histQuery | 1869 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1897 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1968 | 2 | 2 | autoFold, foldKeys |
| refitT | 865 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 949 | 1 | 2 | openSettings, saveSettings |
| livePending | 1896 | 1 | 2 | exprChanged, showPreview |
| previewAgain | 3603 | 1 | 2 | runPreview, stopPreview |
| commitWaiting | 5681 | 1 | 2 | commitWork, startEngine |
| nextOpts | 12907 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 13587 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 37618 | 1 | 2 | clearHistImport, importHistory |
| savingWhat | 38232 | 1 | 2 | fileSaved, saveText |
| S | 914 | 81 | 1 | openSettings |
| NF | 981 | 46 | 1 | applyNumFmt |
| commaMode | 981 | 30 | 1 | applyNumFmt |
| engineReady | 3603 | 11 | 1 | startEngine |
| ansNos | 1727 | 10 | 1 | setAnsNos |
| PRO | 1267 | 6 | 1 | proChanged |
| dualKeys | 2388 | 6 | 1 | applyDualKeys |
| keysFolded | 2432 | 6 | 1 | foldKeys |
| rpnKeys | 2343 | 5 | 1 | buildKeypad |
| histTouching | 1911 | 4 | 1 | histTouchEnd |
| digitsSeen | 29190 | 4 | 1 | digitsMark |
| histReveal | 1901 | 3 | 1 | revealHistLine |
| pinch | 2028 | 3 | 1 | bindPinch |
| engineName | 37132 | 3 | 1 | startEngine |
| ansFromPage | 579 | 2 | 1 | setAnsFromPage |
| liveRes | 1896 | 2 | 1 | showPreview |
| progEl | 2560 | 2 | 1 | progBand |
| rpnEl | 2760 | 2 | 1 | rpnPaint |
| previewTimer | 3603 | 2 | 1 | exprChanged |
| busyTimer | 5681 | 2 | 1 | commitWork |
| flashTimer | 6052 | 2 | 1 | flashRecorded |
| iRad | 15960 | 2 | 1 | computeCurveSolid |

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
| textMax | 843 | 1 | — | 0040-settings.js |
| clampText | 844 | 1 | — | 0040-settings.js |
| textFactor | 845 | 1 | — | 0040-settings.js |
| textScale | 846 | 1 | — | 0040-settings.js |
| histScale | 847 | 1 | — | 0040-settings.js |
| wrapMode | 855 | 1 | — | 0040-settings.js |
| wrapChars | 856 | 1 | — | 0040-settings.js |
| applyWrap | 857 | 5 | — | 0040-settings.js |
| applyTextSize | 866 | 16 | fitScales, refitT | 0040-settings.js |
| refitLines | 882 | 5 | refitT | 0040-settings.js |
| setTextFactor | 889 | 8 | — | 0040-settings.js |

### number format

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| deviceLocale | 963 | 4 | — | 0050-number-format.js |
| localeFormat | 970 | 11 | — | 0050-number-format.js |
| groupLike | 988 | 14 | — | 0050-number-format.js |
| applyNumFmt | 1003 | 5 | NF, commaMode | 0050-number-format.js |
| mapSeps | 1042 | 14 | — | 0050-number-format.js |
| isDigit | 1056 | 1 | — | 0050-number-format.js |
| ungroupDots | 1062 | 5 | — | 0050-number-format.js |
| unApart | 1070 | 1 | — | 0050-number-format.js |
| toInternal | 1071 | 12 | — | 0050-number-format.js |
| basedPoint | 1084 | 1 | — | 0050-number-format.js |
| toDisplay | 1089 | 1 | — | 0050-number-format.js |
| answerDisplay | 1091 | 1 | — | 0050-number-format.js |
| withSigns | 1092 | 7 | — | 0050-number-format.js |
| displayed | 1099 | 8 | — | 0050-number-format.js |
| mathSource | 1124 | 13 | — | 0050-number-format.js |
| commaMath | 1138 | 17 | — | 0050-number-format.js |
| decSign | 1156 | 1 | — | 0050-number-format.js |
| digitSpaces | 1168 | 27 | — | 0050-number-format.js |
| groupedRun | 1198 | 11 | — | 0050-number-format.js |
| barsProblem | 1212 | 5 | — | 0050-number-format.js |
| formatProblem | 1218 | 37 | — | 0050-number-format.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| readPro | 1268 | 8 | — | 0060-pro.js |
| proOffered | 1276 | 1 | — | 0060-pro.js |
| hasPro | 1277 | 1 | — | 0060-pro.js |
| proGate | 1348 | 6 | — | 0060-pro.js |
| maxPrecision | 1354 | 1 | — | 0060-pro.js |
| try3dLeft | 1364 | 4 | — | 0060-pro.js |
| can3d | 1368 | 1 | — | 0060-pro.js |
| may3d | 1370 | 1 | — | 0060-pro.js |
| open3dOk | 1372 | 6 | — | 0060-pro.js |
| startTry3d | 1378 | 6 | — | 0060-pro.js |
| endTry3d | 1385 | 7 | — | 0060-pro.js |
| showTry3d | 1392 | 1 | — | 0060-pro.js |
| trycadLeft | 1397 | 1 | — | 0060-pro.js |
| trycadMark | 1401 | 1 | — | 0060-pro.js |
| trycadWasOn | 1402 | 1 | — | 0060-pro.js |
| cadOk | 1403 | 12 | — | 0060-pro.js |
| endTrycad | 1415 | 6 | — | 0060-pro.js |
| left3d | 1423 | 6 | — | 0060-pro.js |
| reviewApi | 1453 | 4 | — | 0060-pro.js |
| reviewRec | 1457 | 1 | — | 0060-pro.js |
| installTime | 1465 | 6 | — | 0060-pro.js |
| reviewWhy | 1472 | 22 | — | 0060-pro.js |
| reviewMoment | 1495 | 6 | — | 0060-pro.js |
| askReview | 1501 | 6 | — | 0060-pro.js |
| reviewNote | 1507 | 1 | — | 0060-pro.js |
| noteUse | 1513 | 5 | — | 0060-pro.js |
| countGoodAnswer | 1518 | 9 | — | 0060-pro.js |
| reviewDone | 1528 | 7 | — | 0060-pro.js |
| decimalsOnly | 1542 | 1 | — | 0060-pro.js |
| withFraction | 1544 | 1 | — | 0060-pro.js |
| optsFor | 1545 | 4 | — | 0060-pro.js |
| addNotes | 1552 | 4 | — | 0060-pro.js |
| exactBeside | 1559 | 4 | — | 0060-pro.js |
| plainerForms | 1563 | 19 | — | 0060-pro.js |
| engineOpts | 1582 | 7 | — | 0060-pro.js |
| timeLimit | 1614 | 3 | — | 0060-pro.js |

### history

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fitHistory | 1632 | 14 | — | 0070-history.js |
| histLineCheck | 1674 | 16 | — | 0070-history.js |
| validAnsNo | 1690 | 1 | — | 0070-history.js |
| histNoOf | 1708 | 1 | — | 0070-history.js |
| numberLines | 1711 | 6 | histNo | 0070-history.js |
| ansSkip | 1726 | 1 | — | 0070-history.js |
| setAnsNos | 1735 | 4 | ansNos | 0070-history.js |
| ansOf | 1741 | 13 | — | 0070-history.js |
| ansFollowHistory | 1756 | 9 | — | 0070-history.js |
| ansOfNow | 1766 | 7 | — | 0070-history.js |
| keepAsAns | 1775 | 15 | — | 0070-history.js |
| ansAgain | 1790 | 22 | ansLater | 0070-history.js |
| ansNowIndex | 1813 | 6 | — | 0070-history.js |
| ansNowAt | 1820 | 6 | — | 0070-history.js |
| toAsk | 1841 | 1 | — | 0070-history.js |
| askUses | 1842 | 16 | — | 0070-history.js |
| saveHistoryNow | 1859 | 1 | — | 0070-history.js |
| trimHistory | 1862 | 6 | — | 0070-history.js |

### elements

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stickEnd | 1922 | 6 | histStickT | 0080-elements-1.js |
| histToEnd | 1928 | 1 | — | 0080-elements-1.js |
| histUser | 1929 | 1 | — | 0080-elements-1.js |
| pinHistHere | 1930 | 1 | histPinned | 0080-elements-1.js |
| markHistScrolled | 1956 | 4 | histScrolled | 0080-elements-1.js |
| autoFold | 1971 | 10 | autoFolded | 0080-elements-1.js |
| keysBackAtEnd | 1982 | 5 | histPinned, histStickTill, histStickY | 0080-elements-1.js |
| histTouchEnd | 2004 | 1 | histDragged, histFlingTill, histTouching, histUserTill | 0080-elements-1.js |
| keepHistEnd | 2010 | 5 | — | 0080-elements-1.js |
| pinchBusy | 2029 | 1 | — | 0080-elements-1.js |
| pinchApply | 2032 | 9 | — | 0080-elements-1.js |
| freezeLong | 2045 | 9 | — | 0080-elements-1.js |
| thawLong | 2054 | 1 | — | 0080-elements-1.js |
| bindPinch | 2055 | 26 | pinch, pinchDone, pinchTipTimer | 0080-elements-1.js |
| varText | 2165 | 1 | — | 0080-elements-1.js |
| makeKey | 2204 | 46 | — | 0080-elements-1.js |
| bindPress | 2253 | 25 | — | 0080-elements-1.js |
| openVarPop | 2281 | 12 | — | 0080-elements-1.js |
| placeVarPop | 2293 | 6 | — | 0080-elements-1.js |
| closeVarPop | 2299 | 1 | — | 0080-elements-1.js |
| symPage | 2303 | 23 | — | 0080-elements-1.js |
| symFields | 2327 | 12 | — | 0080-elements-1.js |
| buildKeypad | 2344 | 39 | naturalRow, rpnKeys | 0080-elements-1.js |
| applyDualKeys | 2390 | 17 | dualKeys, page2 | 0080-elements-1.js |
| compactKeys | 2413 | 1 | — | 0080-elements-1.js |
| applyCompactKeys | 2414 | 12 | — | 0080-elements-1.js |
| foldKeys | 2433 | 16 | autoFolded, keysFolded | 0080-elements-1.js |
| bindKeySwipes | 2449 | 35 | — | 0080-elements-1.js |
| setPage | 2484 | 13 | page, page2 | 0080-elements-1.js |
| renderPage | 2497 | 13 | — | 0080-elements-1.js |
| updateToolbar | 2510 | 9 | — | 0080-elements-1.js |
| progOn | 2530 | 1 | — | 0080-elements-1.js |
| progDigitOk | 2531 | 4 | — | 0080-elements-1.js |
| progType | 2536 | 7 | — | 0080-elements-1.js |
| progInt | 2544 | 5 | — | 0080-elements-1.js |
| progParts | 2549 | 11 | — | 0080-elements-1.js |
| progBand | 2561 | 10 | progEl | 0080-elements-1.js |
| progSave | 2571 | 1 | — | 0080-elements-1.js |
| rpnClean | 2587 | 10 | — | 0080-elements-1.js |
| rpnItem | 2598 | 8 | — | 0080-elements-1.js |
| rpnLine | 2607 | 1 | — | 0080-elements-1.js |
| rpnFill | 2609 | 6 | — | 0080-elements-1.js |
| rpnRenumber | 2616 | 7 | — | 0080-elements-1.js |
| rpnAllowed | 2623 | 1 | — | 0080-elements-1.js |
| rpnSave | 2625 | 1 | — | 0080-elements-1.js |
| rpnSnap | 2626 | 1 | — | 0080-elements-1.js |
| rpnKey | 2630 | 7 | — | 0080-elements-1.js |
| rpnArg | 2640 | 14 | — | 0080-elements-1.js |
| rpnWork | 2657 | 8 | commitUnc | 0080-elements-1.js |
| histEditing | 2667 | 1 | — | 0080-elements-1.js |
| rpnTake | 2668 | 16 | — | 0080-elements-1.js |
| rpnOp | 2684 | 25 | — | 0080-elements-1.js |
| rpnEnter | 2709 | 11 | — | 0080-elements-1.js |
| rpnSwap | 2720 | 11 | — | 0080-elements-1.js |
| rpnDrop | 2731 | 6 | — | 0080-elements-1.js |
| rpnUndo | 2737 | 7 | — | 0080-elements-1.js |
| rpnShown | 2748 | 12 | — | 0080-elements-1.js |
| rpnPaint | 2761 | 29 | rpnEl | 0080-elements-1.js |
| fitRpn | 2790 | 1 | — | 0080-elements-1.js |
| openProgKeys | 2793 | 6 | — | 0080-elements-1.js |
| progRefresh | 2800 | 5 | progLast | 0080-elements-1.js |
| progPaint | 2805 | 37 | — | 0080-elements-1.js |
| offerUndo | 2851 | 5 | undoText | 0080-elements-1.js |
| dropUndo | 2856 | 5 | undoText | 0080-elements-1.js |
| setExpr | 2874 | 6 | — | 0080-elements-1.js |
| nfOpts | 2884 | 1 | — | 0080-elements-1.js |
| tgt | 2888 | 1 | — | 0080-elements-1.js |
| boxed | 2888 | 1 | — | 0080-elements-1.js |
| targetChanged | 2891 | 1 | — | 0080-elements-1.js |
| boxSelected | 2893 | 1 | — | 0080-elements-1.js |
| stepOver | 2895 | 1 | — | 0080-elements-1.js |
| insert | 2896 | 34 | — | 0080-elements-1.js |
| naturalKey | 2935 | 17 | — | 0080-elements-1.js |
| naturalMove | 2954 | 11 | — | 0080-elements-1.js |
| mlOn | 2973 | 1 | — | 0080-elements-1.js |
| mlSetup | 2984 | 31 | — | 0080-elements-1.js |
| mlTakeFocus | 3015 | 1 | — | 0080-elements-1.js |
| mlDrawn | 3017 | 1 | — | 0080-elements-1.js |
| mlFromField | 3021 | 22 | — | 0080-elements-1.js |
| mlPlain | 3043 | 5 | — | 0080-elements-1.js |
| mlChanged | 3050 | 9 | — | 0080-elements-1.js |
| mlText | 3059 | 1 | — | 0080-elements-1.js |
| mlKeyboard | 3060 | 2 | — | 0080-elements-1.js |
| mlWords | 3063 | 5 | — | 0080-elements-1.js |
| mlInsert | 3069 | 14 | — | 0080-elements-1.js |
| mlAction | 3084 | 8 | — | 0080-elements-1.js |
| action | 3092 | 89 | — | 0080-elements-1.js |
| toggleKeyboard | 3182 | 13 | kbdMinH, kbdW | 0080-elements-1.js |
| fitText | 3301 | 14 | — | 0080-elements-1.js |
| autosize | 3315 | 19 | — | 0080-elements-1.js |
| wrapScroll | 3337 | 7 | — | 0080-elements-1.js |
| wrapWidth | 3344 | 15 | — | 0080-elements-1.js |
| revealX | 3359 | 15 | — | 0080-elements-1.js |
| fitKeyTabs | 3382 | 20 | — | 0085-key-tabs-fit.js |
| lowScreen | 3417 | 1 | — | 0085-key-tabs-fit.js |
| fitLowKeys | 3418 | 19 | — | 0085-key-tabs-fit.js |
| KM_NAMES | 3454 | 1 | — | 0086-key-modes.js |
| kmParen | 3456 | 6 | — | 0086-key-modes.js |
| KM_KEYS | 3462 | 5 | — | 0086-key-modes.js |
| kmBuild | 3467 | 12 | — | 0086-key-modes.js |
| firstModes | 3480 | 5 | — | 0086-key-modes.js |
| kmTitle | 3485 | 1 | — | 0086-key-modes.js |
| kmChoose | 3486 | 5 | — | 0086-key-modes.js |
| kmSet | 3491 | 4 | — | 0086-key-modes.js |
| kmSync | 3496 | 23 | — | 0086-key-modes.js |
| kmLeave | 3520 | 1 | — | 0086-key-modes.js |
| focusExpr | 3521 | 11 | — | 0090-elements-2.js |
| normalizeJa | 3535 | 9 | — | 0090-elements-2.js |
| normalizeExpr | 3554 | 9 | — | 0090-elements-2.js |
| givenExpr | 3570 | 23 | — | 0090-elements-2.js |
| normalizeField | 3593 | 7 | — | 0090-elements-2.js |
| noteField | 3610 | 9 | — | 0090-elements-2.js |
| stepField | 3619 | 13 | — | 0090-elements-2.js |
| syncTyping | 3634 | 1 | — | 0090-elements-2.js |
| exprChanged | 3635 | 19 | livePending, previewTimer | 0090-elements-2.js |
| withoutOpenTo | 3656 | 1 | — | 0090-elements-2.js |
| asRead | 3657 | 1 | — | 0090-elements-2.js |
| treeProblem | 3659 | 23 | — | 0090-elements-2.js |
| isOpen | 3683 | 1 | — | 0090-elements-2.js |
| updateMathView | 3687 | 32 | — | 0090-elements-2.js |
| sameAsNotation | 3720 | 9 | — | 0090-elements-2.js |
| mathMarks | 3732 | 9 | — | 0090-elements-2.js |
| naturalSource | 3747 | 8 | — | 0090-elements-2.js |
| revealAt | 3755 | 10 | — | 0090-elements-2.js |
| revealIn | 3766 | 5 | — | 0090-elements-2.js |
| inputNotes | 3817 | 72 | — | 0090-elements-2.js |
| withNotes | 3891 | 10 | — | 0090-elements-2.js |
| previewFor | 3903 | 24 | — | 0090-elements-2.js |
| previewAnswer | 3928 | 9 | — | 0090-elements-2.js |
| previewRefs | 3940 | 9 | — | 0090-elements-2.js |
| stopPreview | 3951 | 1 | previewAgain | 0090-elements-2.js |
| runPreview | 3952 | 32 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 3991 | 17 | — | 0090-elements-2.js |
| resultOf | 4010 | 1 | — | 0090-elements-2.js |
| shownText | 4011 | 6 | — | 0090-elements-2.js |
| displayResult | 4017 | 7 | — | 0090-elements-2.js |
| typedAgain | 4028 | 5 | — | 0090-elements-2.js |
| copyResultText | 4033 | 5 | — | 0090-elements-2.js |
| latexOf | 4041 | 31 | — | 0090-elements-2.js |
| unitsTeX | 4075 | 20 | — | 0090-elements-2.js |
| ungroupText | 4097 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 4103 | 4 | — | 0090-elements-2.js |
| resultText | 4107 | 4 | — | 0090-elements-2.js |
| splitMatrices | 4118 | 40 | — | 0090-elements-2.js |
| supText | 4171 | 1 | — | 0090-elements-2.js |
| topApprox | 4173 | 13 | — | 0090-elements-2.js |
| answerWords | 4189 | 6 | — | 0090-elements-2.js |
| resultLines | 4196 | 7 | — | 0090-elements-2.js |
| hasUnits | 4204 | 1 | — | 0090-elements-2.js |
| noEndZeros | 4212 | 7 | — | 0090-elements-2.js |
| numberNodes | 4222 | 41 | — | 0090-elements-2.js |
| plainInto | 4264 | 14 | — | 0090-elements-2.js |
| groupText | 4284 | 14 | — | 0090-elements-2.js |
| mathWords | 4302 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 4366 | 8 | — | 0090-elements-2.js |
| mjRedraw | 4397 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 4434 | 7 | — | 0090-elements-2.js |
| showResult | 4441 | 20 | — | 0090-elements-2.js |
| showReply | 4461 | 1 | — | 0090-elements-2.js |
| fitLines | 4464 | 34 | — | 0090-elements-2.js |
| isMathWord | 4501 | 1 | — | 0090-elements-2.js |
| mathResult | 4504 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4715 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4716 | 6 | — | 0090-elements-2.js |
| argName | 4802 | 8 | — | 0090-elements-2.js |
| argNames | 4810 | 1 | — | 0090-elements-2.js |
| kindText | 4811 | 7 | — | 0090-elements-2.js |
| localMessage | 4820 | 16 | — | 0090-elements-2.js |
| sayable | 4844 | 1 | — | 0090-elements-2.js |
| POLE | 4845 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 4846 | 1 | — | 0090-elements-2.js |
| typedCall | 4848 | 4 | — | 0090-elements-2.js |
| TOO_LARGE | 4852 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 4863 | 1 | — | 0100-giac-1.js |
| casKind | 4867 | 4 | — | 0100-giac-1.js |
| lateReply | 4871 | 1 | — | 0100-giac-1.js |
| casUnsolved | 4873 | 10 | — | 0100-giac-1.js |
| typedDecimal | 4886 | 1 | — | 0100-giac-1.js |
| casApproxOnly | 4887 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 4897 | 7 | — | 0100-giac-1.js |
| casHint | 4905 | 13 | — | 0100-giac-1.js |
| casLoad | 4921 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 4925 | 9 | — | 0100-giac-1.js |
| casFailText | 4936 | 1 | — | 0100-giac-1.js |
| casPlain | 4943 | 1 | — | 0100-giac-1.js |
| casShownPlain | 4944 | 1 | — | 0100-giac-1.js |
| casPlainReply | 4949 | 6 | — | 0100-giac-1.js |
| casChecks | 4958 | 1 | — | 0100-giac-1.js |
| casSame | 4959 | 1 | — | 0100-giac-1.js |
| casClose | 4959 | 1 | — | 0100-giac-1.js |
| casBoolNum | 4960 | 1 | — | 0100-giac-1.js |
| casCheck | 4960 | 1 | — | 0100-giac-1.js |
| casPoleFail | 4967 | 26 | — | 0100-giac-1.js |
| casSidesFail | 4997 | 21 | — | 0100-giac-1.js |
| casAngled | 5023 | 1 | — | 0100-giac-1.js |
| giacPairExact | 5029 | 16 | — | 0100-giac-1.js |
| casSigned | 5048 | 9 | — | 0100-giac-1.js |
| casTry | 5058 | 142 | casUsed | 0100-giac-1.js |
| withGiac | 5206 | 21 | — | 0100-giac-1.js |
| undoneMessage | 5229 | 64 | — | 0100-giac-1.js |
| whyNone | 5294 | 6 | — | 0100-giac-1.js |
| topArgs | 5301 | 10 | — | 0100-giac-1.js |
| orderNote | 5313 | 3 | — | 0100-giac-1.js |
| INFINITE_SUM | 5316 | 1 | — | 0100-giac-1.js |
| engineForm | 5317 | 1 | — | 0100-giac-1.js |
| exactAgain | 5328 | 11 | — | 0100-giac-1.js |
| fixIntegral | 5339 | 32 | — | 0100-giac-1.js |
| QUANTITY | 5377 | 15 | — | 0100-giac-1.js |
| quantityName | 5392 | 1 | — | 0100-giac-1.js |
| dimText | 5394 | 12 | — | 0100-giac-1.js |
| mismatchNote | 5406 | 4 | — | 0100-giac-1.js |
| unitsNamed | 5416 | 11 | — | 0100-giac-1.js |
| targetOf | 5428 | 19 | — | 0100-giac-1.js |
| dimSum | 5448 | 1 | — | 0100-giac-1.js |
| powersOf | 5449 | 1 | — | 0100-giac-1.js |
| sourceOf | 5451 | 17 | — | 0100-giac-1.js |
| KIND_NAME | 5470 | 1 | — | 0100-giac-1.js |
| oneOfKinds | 5471 | 1 | — | 0100-giac-1.js |
| otherKind | 5472 | 1 | — | 0100-giac-1.js |
| nearKind | 5475 | 2 | — | 0100-giac-1.js |
| showUnitLine | 5531 | 25 | — | 0100-giac-1.js |
| showPreview | 5564 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 5576 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 5577 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 5578 | 39 | — | 0100-giac-1.js |
| inchHint | 5620 | 10 | — | 0100-giac-1.js |
| zeroPowIn | 5634 | 1 | — | 0100-giac-1.js |
| symbolNote | 5637 | 21 | — | 0100-giac-1.js |
| inNote | 5659 | 4 | — | 0100-giac-1.js |
| inchNote | 5663 | 10 | — | 0100-giac-1.js |
| cutMessage | 5674 | 6 | — | 0100-giac-1.js |
| fieldEnd | 5696 | 1 | — | 0100-giac-1.js |
| fieldStep | 5697 | 1 | — | 0100-giac-1.js |
| later | 5698 | 1 | — | 0100-giac-1.js |
| waits | 5699 | 1 | — | 0100-giac-1.js |
| commit | 5720 | 17 | committing, stopping | 0100-giac-1.js |
| sayNote | 5739 | 5 | — | 0100-giac-1.js |
| unanswered | 5746 | 7 | — | 0100-giac-1.js |
| exactCame | 5756 | 3 | — | 0100-giac-1.js |
| commitWork | 5759 | 270 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 6044 | 1 | — | 0100-giac-1.js |
| keptStale | 6045 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 6049 | 1 | — | 0100-giac-1.js |
| flashRecorded | 6053 | 8 | flashTimer | 0100-giac-1.js |
| keptShow | 6063 | 12 | — | 0100-giac-1.js |
| keepLine | 6075 | 37 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 6116 | 20 | — | 0100-giac-1.js |
| releaseKept | 6138 | 31 | kept | 0100-giac-1.js |
| keptRoom | 6170 | 1 | — | 0100-giac-1.js |
| keptCut | 6177 | 50 | — | 0100-giac-1.js |
| keptStillNewest | 6228 | 5 | — | 0100-giac-1.js |
| refreshDefined | 6253 | 15 | defCount | 0100-giac-1.js |
| saveArgs | 6286 | 16 | — | 0100-giac-1.js |
| definitionKept | 6304 | 23 | — | 0100-giac-1.js |
| definitionMade | 6327 | 11 | — | 0100-giac-1.js |
| setInput | 6338 | 12 | — | 0100-giac-1.js |
| hasAns | 6356 | 1 | — | 0110-giac-2.js |
| ansResolved | 6357 | 14 | — | 0110-giac-2.js |
| nativeFailed | 6378 | 7 | — | 0110-giac-2.js |
| announce | 6410 | 7 | — | 0110-giac-2.js |
| formBoxes | 6443 | 1 | — | 0110-giac-2.js |
| cfRow | 6445 | 1 | — | 0110-giac-2.js |
| cfCol | 6446 | 1 | — | 0110-giac-2.js |
| cfOp | 6447 | 1 | — | 0110-giac-2.js |
| cfBig | 6448 | 1 | — | 0110-giac-2.js |
| cfT | 6449 | 1 | — | 0110-giac-2.js |
| cfLbl | 6450 | 1 | — | 0110-giac-2.js |
| textWidth | 6550 | 1 | — | 0110-giac-2.js |
| cfTeX | 6552 | 1 | — | 0110-giac-2.js |
| renderTeX | 6553 | 4 | — | 0110-giac-2.js |
| scanBox | 6561 | 11 | — | 0110-giac-2.js |
| boxText | 6573 | 5 | — | 0110-giac-2.js |
| asUnknown | 6581 | 5 | — | 0110-giac-2.js |
| formUnknown | 6589 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 6591 | 9 | — | 0110-giac-2.js |
| formVar | 6601 | 5 | — | 0110-giac-2.js |
| formValue | 6606 | 10 | — | 0110-giac-2.js |
| eqNames | 6617 | 4 | — | 0110-giac-2.js |
| countEq | 6621 | 1 | — | 0110-giac-2.js |
| formProblems | 6623 | 36 | — | 0110-giac-2.js |
| formMissing | 6660 | 9 | — | 0110-giac-2.js |
| openForm | 6670 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6793 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6855 | 24 | — | 0110-giac-2.js |
| matrixLayout | 6879 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 6929 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 6933 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 6968 | 7 | — | 0110-giac-2.js |
| showCellPos | 6975 | 5 | — | 0110-giac-2.js |
| matrixExpr | 6980 | 27 | — | 0110-giac-2.js |
| equationsLayout | 7009 | 10 | — | 0110-giac-2.js |
| saveEqCells | 7019 | 1 | — | 0110-giac-2.js |
| buildEquations | 7020 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 7054 | 2 | — | 0110-giac-2.js |
| removeEquation | 7056 | 10 | — | 0110-giac-2.js |
| eqVarNames | 7067 | 6 | — | 0110-giac-2.js |
| eqSide | 7074 | 5 | — | 0110-giac-2.js |
| solveExpr | 7079 | 13 | — | 0110-giac-2.js |
| matrixProblem | 7093 | 4 | — | 0110-giac-2.js |
| closeForm | 7097 | 11 | editTarget | 0110-giac-2.js |
| formNext | 7109 | 4 | — | 0110-giac-2.js |
| focusBox | 7116 | 8 | editTarget | 0110-giac-2.js |
| formMove | 7125 | 11 | — | 0110-giac-2.js |
| formEnter | 7139 | 17 | — | 0110-giac-2.js |
| formChanged | 7156 | 68 | — | 0110-giac-2.js |
| revealResult | 7228 | 14 | — | 0110-giac-2.js |
| formInsert | 7243 | 17 | — | 0110-giac-2.js |
| formCalculate | 7260 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 7293 | 8 | — | 0110-giac-2.js |
| formRestore | 7301 | 8 | — | 0110-giac-2.js |
| formRemember | 7310 | 19 | — | 0110-giac-2.js |
| keepDraft | 7332 | 5 | — | 0110-giac-2.js |
| updateFormBar | 7337 | 5 | — | 0110-giac-2.js |
| formStep | 7343 | 14 | — | 0110-giac-2.js |
| formClear | 7357 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 7368 | 23 | — | 0110-giac-2.js |
| matrixCells | 7392 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 7402 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 7415 | 8 | — | 0110-giac-2.js |
| tableIn | 7432 | 18 | — | 0110-giac-2.js |
| splitRow | 7450 | 1 | — | 0110-giac-2.js |
| pasteValue | 7466 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 7474 | 10 | — | 0110-giac-2.js |
| pastedValues | 7485 | 7 | — | 0110-giac-2.js |
| pastedCells | 7493 | 8 | — | 0110-giac-2.js |
| pasteText | 7503 | 6 | — | 0110-giac-2.js |
| clipApi | 7512 | 1 | — | 0110-giac-2.js |
| clipShow | 7515 | 4 | — | 0110-giac-2.js |
| clipLook | 7519 | 8 | — | 0110-giac-2.js |
| clipPaste | 7527 | 11 | — | 0110-giac-2.js |
| pasteChoice | 7540 | 62 | — | 0110-giac-2.js |
| pastedExpr | 7609 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 7618 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 7647 | 27 | — | 0110-giac-2.js |
| parseBlock | 7675 | 14 | — | 0110-giac-2.js |
| matrixPaste | 7689 | 21 | — | 0110-giac-2.js |
| formPaste | 7710 | 28 | — | 0110-giac-2.js |
| splitTop | 7740 | 11 | — | 0110-giac-2.js |
| formFromExpr | 7751 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 7794 | 9 | — | 0110-giac-2.js |
| hasX | 7809 | 1 | — | 0110-giac-2.js |
| r6 | 7810 | 1 | — | 0110-giac-2.js |
| eqVars | 7811 | 4 | — | 0110-giac-2.js |
| formGraphable | 7815 | 19 | — | 0110-giac-2.js |
| resultNumbers | 7835 | 12 | — | 0110-giac-2.js |
| around | 7847 | 1 | — | 0110-giac-2.js |
| pairText | 7849 | 1 | — | 0110-giac-2.js |
| formGraph | 7850 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 7934 | 11 | — | 0120-giac-3.js |
| plotSystem | 7946 | 15 | — | 0120-giac-3.js |
| matrixRows | 7972 | 15 | — | 0120-giac-3.js |
| graphRoute | 7987 | 39 | — | 0120-giac-3.js |
| graphOf | 8026 | 23 | — | 0120-giac-3.js |
| graphLabel | 8050 | 2 | — | 0120-giac-3.js |
| plottable | 8057 | 3 | — | 0120-giac-3.js |
| updateNextBox | 8066 | 1 | — | 0120-giac-3.js |
| beforeClose | 8068 | 4 | — | 0120-giac-3.js |
| selectBox | 8074 | 17 | — | 0120-giac-3.js |
| firstPart | 8093 | 1 | — | 0120-giac-3.js |
| referenceParts | 8107 | 1 | — | 0120-giac-3.js |
| referenceText | 8108 | 1 | — | 0120-giac-3.js |
| replaceRefs | 8109 | 1 | — | 0120-giac-3.js |
| lineRefs | 8111 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 8112 | 20 | — | 0120-giac-3.js |
| bareOfRefs | 8139 | 1 | — | 0120-giac-3.js |
| resolveRefs | 8161 | 1 | — | 0120-giac-3.js |
| asValue | 8164 | 1 | — | 0120-giac-3.js |
| refsPut | 8166 | 23 | — | 0120-giac-3.js |
| putAns | 8195 | 8 | — | 0120-giac-3.js |
| ansPutIn | 8206 | 1 | — | 0120-giac-3.js |
| isOwnName | 8217 | 1 | — | 0120-giac-3.js |
| ansApart | 8218 | 1 | — | 0120-giac-3.js |
| ansFixed | 8219 | 12 | — | 0120-giac-3.js |
| ansNot | 8231 | 4 | — | 0120-giac-3.js |
| expandHistRefs | 8245 | 1 | — | 0120-giac-3.js |
| hasConstant | 8278 | 4 | — | 0120-giac-3.js |
| rowValue | 8283 | 9 | — | 0120-giac-3.js |
| insertText | 8296 | 1 | — | 0120-giac-3.js |
| wrapValue | 8297 | 1 | — | 0120-giac-3.js |
| shownRoundNote | 8300 | 7 | — | 0120-giac-3.js |
| roundHowText | 8308 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 8314 | 1 | — | 0120-giac-3.js |
| approxDecimal | 8320 | 1 | — | 0120-giac-3.js |
| sureZeros | 8325 | 5 | — | 0120-giac-3.js |
| farFrom | 8331 | 8 | — | 0120-giac-3.js |
| halfUlp | 8340 | 1 | — | 0120-giac-3.js |
| keptValue | 8348 | 11 | — | 0120-giac-3.js |
| applyUnc | 8361 | 1 | — | 0120-giac-3.js |
| settlePM | 8366 | 1 | — | 0120-giac-3.js |
| settleUnc | 8371 | 24 | — | 0120-giac-3.js |
| pmRight | 8412 | 1 | — | 0120-giac-3.js |
| lossKind | 8413 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 8428 | 1 | — | 0120-giac-3.js |
| lossFound | 8432 | 18 | — | 0120-giac-3.js |
| settleLoss | 8452 | 35 | — | 0120-giac-3.js |
| lossPreview | 8489 | 6 | — | 0120-giac-3.js |
| decParts | 8497 | 1 | — | 0120-giac-3.js |
| sigDigits | 8499 | 1 | — | 0120-giac-3.js |
| roundSig | 8501 | 1 | — | 0120-giac-3.js |
| decAgree | 8503 | 1 | — | 0120-giac-3.js |
| curPrecision | 8505 | 1 | — | 0120-giac-3.js |
| ansPrecision | 8509 | 1 | — | 0120-giac-3.js |
| ansBack | 8525 | 10 | ansLater | 0120-giac-3.js |
| isSure | 8543 | 1 | — | 0120-giac-3.js |
| bigGet | 8549 | 1 | — | 0120-giac-3.js |
| forgetWorked | 8552 | 1 | — | 0120-giac-3.js |
| bigTried | 8553 | 1 | — | 0120-giac-3.js |
| hpGet | 8554 | 1 | — | 0120-giac-3.js |
| selUnc | 8558 | 5 | — | 0120-giac-3.js |
| lineUsable | 8564 | 1 | — | 0120-giac-3.js |
| refApprox | 8566 | 7 | — | 0120-giac-3.js |
| refineRefs | 8577 | 36 | — | 0120-giac-3.js |
| askExact | 8623 | 8 | — | 0120-giac-3.js |
| askValue | 8631 | 14 | — | 0120-giac-3.js |
| sameAsShown | 8647 | 23 | — | 0120-giac-3.js |
| knowSure | 8672 | 26 | — | 0120-giac-3.js |
| sureRefs | 8699 | 6 | — | 0120-giac-3.js |
| lineAgain | 8710 | 1 | — | 0120-giac-3.js |
| ungrouped | 8711 | 1 | — | 0120-giac-3.js |
| bigExact | 8712 | 28 | — | 0120-giac-3.js |
| endsWithValue | 8753 | 11 | — | 0120-giac-3.js |
| startsWithValue | 8765 | 6 | — | 0120-giac-3.js |
| isFunctionName | 8771 | 4 | — | 0120-giac-3.js |
| insertResult | 8776 | 37 | tapRef | 0120-giac-3.js |
| addTapMark | 8815 | 9 | — | 0120-giac-3.js |
| dropTapMark | 8824 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 8826 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 8832 | 1 | — | 0120-giac-3.js |
| paintTapMark | 8833 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 8841 | 1 | — | 0120-giac-3.js |
| renderHistory | 8849 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 8888 | 4 | — | 0120-giac-3.js |
| drawOlder | 8892 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 8907 | 1 | — | 0120-giac-3.js |
| prettyExpr | 8911 | 12 | — | 0120-giac-3.js |
| historyItem | 8924 | 61 | — | 0120-giac-3.js |
| fitResultBox | 8987 | 21 | — | 0120-giac-3.js |
| fitMatrices | 9013 | 16 | — | 0120-giac-3.js |
| oneItems | 9036 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 9037 | 1 | — | 0120-giac-3.js |
| oneLineMay | 9038 | 11 | — | 0120-giac-3.js |
| oneLines | 9049 | 14 | — | 0120-giac-3.js |
| edgeFade | 9065 | 6 | — | 0120-giac-3.js |
| fadeSel | 9075 | 1 | — | 0120-giac-3.js |
| fadesIn | 9076 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 9089 | 9 | — | 0120-giac-3.js |
| bindLongPress | 9101 | 27 | — | 0120-giac-3.js |
| placeNumbers | 9132 | 46 | numQ | 0120-giac-3.js |
| lineFsMax | 9184 | 1 | — | 0120-giac-3.js |
| lineFsApply | 9185 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 9193 | 34 | sheetResolve | 0120-giac-3.js |
| menuName | 9228 | 1 | — | 0120-giac-3.js |
| historyMenu | 9229 | 93 | — | 0120-giac-3.js |
| functionOfX | 9325 | 8 | — | 0120-giac-3.js |
| outerParens | 9334 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 9353 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 9412 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 9422 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 9432 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 9445 | 5 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 9450 | 11 | — | 0130-next-steps-and-details-1.js |
| formSays | 9462 | 1 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 9464 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 9477 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 9480 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 9500 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 9506 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 9507 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 9514 | 26 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 9544 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 9545 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 9549 | 18 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 9567 | 109 | — | 0130-next-steps-and-details-1.js |
| detailRows | 9685 | 41 | — | 0130-next-steps-and-details-1.js |
| openWhole | 9733 | 191 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 9924 | 61 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 9986 | 34 | — | 0130-next-steps-and-details-1.js |
| unitRows | 10021 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 10042 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 11156 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 11170 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 11173 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 11179 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 11180 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 11197 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 11201 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 11202 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 11214 | 8 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 11224 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 11286 | 38 | — | 0140-next-steps-and-details-2.js |
| openSteps | 11326 | 132 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 11459 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 11501 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 11508 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 11509 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 11521 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 11522 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 11523 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 11524 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 11530 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 11556 | 1 | — | 0150-a-line-of-the.js |
| toolLinePassed | 11570 | 7 | — | 0150-a-line-of-the.js |
| addToolLine | 11577 | 16 | histPinned | 0150-a-line-of-the.js |
| syncLiveRow | 11593 | 62 | — | 0150-a-line-of-the.js |
| liveCell | 11662 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 11704 | 7 | — | 0150-a-line-of-the.js |
| caretX | 11713 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 11722 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 11731 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 11741 | 14 | — | 0150-a-line-of-the.js |
| caretKept | 11757 | 7 | — | 0150-a-line-of-the.js |
| caretDown | 11765 | 5 | — | 0150-a-line-of-the.js |
| revealCaret | 11771 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 11787 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 11792 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 11804 | 1 | — | 0150-a-line-of-the.js |
| escRe | 11805 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 11807 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 11810 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 11816 | 9 | — | 0150-a-line-of-the.js |
| mayHide | 11829 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 11830 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 11832 | 6 | — | 0150-a-line-of-the.js |
| noAnsYet | 11839 | 4 | — | 0150-a-line-of-the.js |
| ansGone | 11857 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 11868 | 1 | — | 0150-a-line-of-the.js |
| editRefs | 11873 | 17 | — | 0150-a-line-of-the.js |
| ownAns | 11894 | 9 | — | 0150-a-line-of-the.js |
| heldFor | 11904 | 6 | — | 0150-a-line-of-the.js |
| memValue | 11914 | 6 | — | 0150-a-line-of-the.js |
| memPut | 11921 | 1 | — | 0150-a-line-of-the.js |
| snapEntry | 11929 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 11930 | 1 | — | 0150-a-line-of-the.js |
| usedBelow | 11979 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 11983 | 10 | — | 0150-a-line-of-the.js |
| recalcNamed | 11993 | 44 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 12042 | 14 | — | 0150-a-line-of-the.js |
| defAbove | 12060 | 1 | — | 0150-a-line-of-the.js |
| usedNames | 12061 | 1 | — | 0150-a-line-of-the.js |
| namesOf | 12062 | 1 | — | 0150-a-line-of-the.js |
| isFunction | 12063 | 1 | — | 0150-a-line-of-the.js |
| usedInDef | 12066 | 4 | — | 0150-a-line-of-the.js |
| namesAt | 12071 | 6 | — | 0150-a-line-of-the.js |
| namesPast | 12078 | 1 | — | 0150-a-line-of-the.js |
| giveLine | 12081 | 13 | — | 0150-a-line-of-the.js |
| giveNames | 12094 | 1 | — | 0150-a-line-of-the.js |
| namesBack | 12096 | 7 | — | 0150-a-line-of-the.js |
| editDependents | 12107 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 12115 | 25 | — | 0150-a-line-of-the.js |
| isAnsNow | 12143 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 12145 | 14 | — | 0150-a-line-of-the.js |
| redrawEntries | 12159 | 12 | — | 0150-a-line-of-the.js |
| revealHistLine | 12175 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 12209 | 11 | — | 0150-a-line-of-the.js |
| madeOf | 12223 | 6 | — | 0150-a-line-of-the.js |
| oneNumber | 12230 | 1 | — | 0150-a-line-of-the.js |
| readingNote | 12231 | 7 | — | 0150-a-line-of-the.js |
| heldHistEdit | 12243 | 5 | — | 0150-a-line-of-the.js |
| applyHistEdit | 12248 | 161 | histEdit | 0150-a-line-of-the.js |
| tapButton | 12410 | 6 | — | 0150-a-line-of-the.js |
| sheet | 12420 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 12438 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 12447 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 12468 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 12474 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 12495 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 12501 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 12511 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 12526 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 12558 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 12563 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 12602 | 15 | undoText | 0150-a-line-of-the.js |
| sheetName | 12632 | 4 | — | 0150-a-line-of-the.js |
| layers | 12636 | 17 | — | 0150-a-line-of-the.js |
| panel | 12655 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 12700 | 72 | — | 0150-a-line-of-the.js |
| fitTitle | 12775 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 12783 | 13 | — | 0150-a-line-of-the.js |
| recalcWithDigits | 12800 | 50 | — | 0150-a-line-of-the.js |
| openRates | 12851 | 27 | ratesTime | 0150-a-line-of-the.js |
| promptSheet | 12881 | 20 | sheetResolve | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 12908 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 12913 | 14 | — | 0160-examples.js |
| runStarter | 12927 | 6 | nextOpts | 0160-examples.js |
| inRadians | 12937 | 1 | — | 0160-examples.js |
| useExample | 13079 | 4 | — | 0160-examples.js |
| openExamples | 13083 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 13119 | 8 | — | 0170-catalogs.js |
| readCatalog | 13134 | 33 | — | 0170-catalogs.js |
| addPrefixed | 13200 | 8 | — | 0170-catalogs.js |
| addCurrencies | 13208 | 7 | — | 0170-catalogs.js |
| catName | 13256 | 1 | — | 0170-catalogs.js |
| openCatalog | 13426 | 68 | — | 0170-catalogs.js |
| localName | 13499 | 8 | — | 0170-catalogs.js |
| catalogRow | 13507 | 39 | — | 0170-catalogs.js |
| syntaxArgs | 13547 | 6 | — | 0170-catalogs.js |
| argSep | 13555 | 1 | — | 0170-catalogs.js |
| syntaxText | 13556 | 9 | — | 0170-catalogs.js |
| functionTemplate | 13567 | 4 | — | 0170-catalogs.js |
| useItem | 13571 | 5 | — | 0170-catalogs.js |
| unitText | 13614 | 5 | — | 0170-catalogs.js |
| loadSugData | 13619 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 13626 | 26 | sugData | 0170-catalogs.js |
| sugContext | 13654 | 16 | — | 0170-catalogs.js |
| lookupUnit | 13670 | 15 | — | 0170-catalogs.js |
| unitsIn | 13687 | 14 | — | 0170-catalogs.js |
| unitNote | 13701 | 1 | — | 0170-catalogs.js |
| conversionChips | 13739 | 13 | — | 0170-catalogs.js |
| nameChips | 13754 | 40 | — | 0170-catalogs.js |
| unitCategory | 13795 | 4 | — | 0170-catalogs.js |
| showSuggest | 13799 | 11 | — | 0170-catalogs.js |
| applySuggest | 13811 | 22 | — | 0170-catalogs.js |
| ARG_WORDS | 13838 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 13880 | 62 | — | 0170-catalogs.js |
| argContext | 13948 | 18 | — | 0170-catalogs.js |
| updateArgHint | 13966 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 14003 | 16 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 14035 | 1 | — | 0180-plot.js |
| topParts | 14037 | 12 | — | 0180-plot.js |
| topEquals | 14050 | 9 | — | 0180-plot.js |
| polarText | 14060 | 1 | — | 0180-plot.js |
| lineItems | 14062 | 28 | — | 0180-plot.js |
| equal2dKey | 14094 | 1 | — | 0180-plot.js |
| equal2dFor | 14095 | 9 | — | 0180-plot.js |
| plotItems | 14104 | 7 | — | 0180-plot.js |
| itemDefines | 14114 | 1 | — | 0180-plot.js |
| boxKind | 14129 | 1 | — | 0180-plot.js |
| tRange | 14131 | 1 | — | 0180-plot.js |
| sampleCurve | 14133 | 28 | — | 0180-plot.js |
| marchCells | 14163 | 48 | — | 0180-plot.js |
| gridAxis | 14211 | 1 | — | 0180-plot.js |
| computeImplicit | 14213 | 50 | — | 0180-plot.js |
| implicitWindow | 14264 | 8 | — | 0180-plot.js |
| shownExpr | 14275 | 1 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 14287 | 1 | — | 0190-sliders.js |
| fkLetters | 14290 | 4 | — | 0190-sliders.js |
| sliderLetters | 14294 | 10 | — | 0190-sliders.js |
| withSliders | 14305 | 4 | — | 0190-sliders.js |
| sliderOf | 14312 | 9 | — | 0190-sliders.js |
| sliderSet | 14321 | 5 | — | 0190-sliders.js |
| sliderValues | 14326 | 5 | — | 0190-sliders.js |
| sliderShown | 14331 | 1 | — | 0190-sliders.js |
| sliderBox | 14334 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 14462 | 22 | — | 0190-sliders.js |
| sliderGif | 14486 | 39 | — | 0190-sliders.js |
| frameWithBand | 14526 | 12 | — | 0190-sliders.js |
| closedCurve | 14540 | 6 | — | 0190-sliders.js |
| selfCrossings | 14552 | 35 | — | 0190-sliders.js |
| crossesItself | 14587 | 40 | — | 0190-sliders.js |
| polarCover | 14636 | 42 | — | 0190-sliders.js |
| overlapShare | 14678 | 38 | — | 0190-sliders.js |
| polarAreaParts | 14718 | 31 | — | 0190-sliders.js |
| curvesBoxOf | 14749 | 1 | — | 0190-sliders.js |
| curveValue | 14750 | 21 | — | 0190-sliders.js |
| curveToolsChanged | 14771 | 23 | — | 0190-sliders.js |
| computeCurves | 14794 | 12 | — | 0190-sliders.js |
| curvesBox | 14807 | 8 | — | 0190-sliders.js |
| drawCurves | 14815 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 14835 | 10 | — | 0190-sliders.js |
| openPlot | 14845 | 213 | — | 0190-sliders.js |
| openPlotWith | 15066 | 30 | — | 0190-sliders.js |
| askEngine | 15101 | 4 | — | 0190-sliders.js |
| askNumber | 15110 | 4 | — | 0190-sliders.js |
| askText | 15116 | 1 | — | 0190-sliders.js |
| withoutC | 15120 | 8 | — | 0190-sliders.js |
| applyPending | 15129 | 45 | — | 0190-sliders.js |
| compute | 15174 | 98 | — | 0190-sliders.js |
| autoView | 15272 | 50 | — | 0190-sliders.js |
| ctlRoom | 15323 | 4 | — | 0190-sliders.js |
| withoutRoom | 15328 | 5 | — | 0190-sliders.js |
| gifRoom | 15334 | 5 | — | 0190-sliders.js |
| niceStep | 15339 | 6 | — | 0190-sliders.js |
| fmt | 15346 | 7 | — | 0190-sliders.js |
| gridValues | 15355 | 8 | — | 0190-sliders.js |
| viewOk | 15364 | 4 | — | 0190-sliders.js |
| draw | 15368 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 15479 | 27 | — | 0190-sliders.js |
| shortValue | 15508 | 10 | — | 0190-sliders.js |
| zoom | 15518 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 15549 | 134 | — | 0190-sliders.js |
| showPoint | 15683 | 22 | — | 0190-sliders.js |
| setItems | 15706 | 29 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 15738 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 15786 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 15787 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 15792 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 15808 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 15812 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 15813 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 15828 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 15857 | 10 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 15871 | 21 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 15896 | 52 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 15958 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 15963 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 15964 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 15966 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 15970 | 10 | — | 0210-integrals-for-lengths-areas.js |
| arcText | 15982 | 13 | — | 0210-integrals-for-lengths-areas.js |
| symText | 15996 | 5 | — | 0210-integrals-for-lengths-areas.js |
| surfaceText | 16002 | 4 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 16011 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 16037 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 16055 | 22 | — | 0210-integrals-for-lengths-areas.js |
| halved | 16079 | 10 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 16091 | 8 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 16100 | 1 | — | 0210-integrals-for-lengths-areas.js |
| nothing | 16103 | 1 | — | 0210-integrals-for-lengths-areas.js |
| trusted | 16105 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 16113 | 14 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 16133 | 22 | — | 0210-integrals-for-lengths-areas.js |
| simpsonTurn | 16156 | 8 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 16164 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 16166 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 16180 | 26 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 16206 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 16208 | 5 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 16214 | 15 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 16229 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 16237 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 16239 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 16259 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 16282 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 16288 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 16295 | 19 | — | 0220-only-where-the-functions.js |
| realIntervals | 16317 | 30 | — | 0220-only-where-the-functions.js |
| fineSamples | 16348 | 4 | — | 0220-only-where-the-functions.js |
| endSamples | 16354 | 6 | — | 0220-only-where-the-functions.js |
| breakIn | 16364 | 31 | — | 0220-only-where-the-functions.js |
| breaksOf | 16396 | 19 | — | 0220-only-where-the-functions.js |
| valuesAt | 16416 | 1 | — | 0220-only-where-the-functions.js |
| smoothAt | 16418 | 9 | — | 0220-only-where-the-functions.js |
| cornerIn | 16428 | 16 | — | 0220-only-where-the-functions.js |
| topIn | 16446 | 7 | — | 0220-only-where-the-functions.js |
| partsAt | 16454 | 5 | — | 0220-only-where-the-functions.js |
| zerosTouched | 16461 | 14 | — | 0220-only-where-the-functions.js |
| intersectParts | 16478 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 16490 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 16503 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 16505 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 16510 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 16516 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 16517 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 16519 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 16520 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 16527 | 8 | — | 0220-only-where-the-functions.js |
| curveRange | 16537 | 6 | — | 0220-only-where-the-functions.js |
| curveOwn | 16545 | 51 | — | 0220-only-where-the-functions.js |
| cuspsOf | 16597 | 19 | — | 0220-only-where-the-functions.js |
| arcByValues | 16618 | 4 | — | 0220-only-where-the-functions.js |
| roughly | 16623 | 7 | — | 0220-only-where-the-functions.js |
| integralInPieces | 16631 | 12 | — | 0220-only-where-the-functions.js |
| curveLength | 16646 | 29 | — | 0220-only-where-the-functions.js |
| computeLength | 16678 | 63 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 16747 | 65 | — | 0230-area.js |
| syncAreaBox | 16813 | 8 | — | 0230-area.js |
| setAreaOpen | 16823 | 11 | — | 0230-area.js |
| revToggled | 16836 | 11 | — | 0230-area.js |
| revFailed | 16855 | 6 | — | 0230-area.js |
| revLit | 16861 | 1 | — | 0230-area.js |
| revTo3d | 16862 | 25 | — | 0230-area.js |
| revHint | 16889 | 13 | — | 0230-area.js |
| revReady | 16904 | 7 | — | 0230-area.js |
| buildShapes | 16915 | 27 | — | 0230-area.js |
| buildShapes2d | 16942 | 1 | — | 0230-area.js |
| drawShape2d | 16945 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 16957 | 23 | — | 0230-area.js |
| areaG | 16980 | 1 | — | 0230-area.js |
| areaTyped | 16984 | 1 | — | 0230-area.js |
| areaPairChanged | 16985 | 69 | — | 0230-area.js |
| areaEdgeMoved | 17057 | 16 | — | 0230-area.js |
| findCrossings | 17077 | 44 | — | 0230-area.js |
| crossingsOver | 17124 | 12 | — | 0230-area.js |
| short | 17137 | 1 | — | 0230-area.js |
| splitRoots | 17139 | 8 | — | 0230-area.js |
| computeArea | 17150 | 12 | — | 0230-area.js |
| areaNotDrawn | 17163 | 10 | — | 0230-area.js |
| areaKey | 17174 | 4 | — | 0230-area.js |
| showAreaMode | 17178 | 7 | — | 0230-area.js |
| setAreaMode | 17185 | 11 | — | 0230-area.js |
| revealArea | 17197 | 9 | — | 0230-area.js |
| computeAreaOnly | 17207 | 95 | — | 0230-area.js |
| seriesY | 17304 | 11 | — | 0230-area.js |
| drawArea | 17315 | 88 | — | 0230-area.js |
| fmtK | 17404 | 5 | — | 0230-area.js |
| revState | 17410 | 4 | — | 0230-area.js |
| revUndoable | 17414 | 12 | — | 0230-area.js |
| revRestore | 17426 | 7 | — | 0230-area.js |
| revOpen | 17434 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 17453 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 17454 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 17456 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 17461 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 17473 | 1 | — | 0240-solids-of-revolution.js |
| revInside | 17476 | 11 | — | 0240-solids-of-revolution.js |
| revSolve | 17489 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 17504 | 48 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 17553 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 17560 | 5 | — | 0240-solids-of-revolution.js |
| poleEndless | 17567 | 8 | — | 0240-solids-of-revolution.js |
| revIntegral | 17578 | 21 | — | 0240-solids-of-revolution.js |
| areaByPieces | 17601 | 20 | — | 0240-solids-of-revolution.js |
| areaAgrees | 17622 | 12 | — | 0240-solids-of-revolution.js |
| revConst | 17636 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 17646 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 17650 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 17705 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 17707 | 145 | — | 0240-solids-of-revolution.js |
| revSymmetric | 17853 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 17880 | 88 | — | 0240-solids-of-revolution.js |
| buildRevolution | 17971 | 143 | — | 0240-solids-of-revolution.js |
| revPappus | 18117 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 18149 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 18162 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 18178 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 18179 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 18181 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 18193 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 18206 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 18213 | 4 | — | 0240-solids-of-revolution.js |
| radText | 18217 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 18228 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 18434 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 18451 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 18617 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 18635 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 18638 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 18662 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 18682 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 18689 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 18714 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 18727 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 18793 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 18906 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 18941 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 18954 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 18984 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 19006 | 1 | — | 0260-volume.js |
| shapeTo3d | 19008 | 7 | — | 0260-volume.js |
| buildVolume3d | 19015 | 146 | — | 0260-volume.js |
| volumeAuto | 19163 | 10 | — | 0260-volume.js |
| volumeAndSurface | 19175 | 7 | — | 0260-volume.js |
| drawSphere | 19184 | 26 | — | 0260-volume.js |
| clearVolume | 19211 | 8 | — | 0260-volume.js |
| setVolumeShade | 19221 | 15 | — | 0260-volume.js |
| solidNow | 19244 | 7 | — | 0260-volume.js |
| showSolidValues | 19251 | 17 | — | 0260-volume.js |
| solidRefresh | 19269 | 4 | — | 0260-volume.js |
| closeVolumeBox | 19274 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 19281 | 30 | — | 0260-volume.js |
| volumeSetup | 19312 | 10 | — | 0260-volume.js |
| realRegion | 19332 | 10 | — | 0260-volume.js |
| findRealRegion | 19342 | 58 | — | 0260-volume.js |
| signChanges | 19401 | 9 | — | 0260-volume.js |
| polar | 19410 | 1 | — | 0260-volume.js |
| regionExpr | 19413 | 6 | — | 0260-volume.js |
| regionNumeric | 19421 | 10 | — | 0260-volume.js |
| regionDigits | 19432 | 1 | — | 0260-volume.js |
| regionExact | 19438 | 1 | — | 0260-volume.js |
| regionIntegral | 19441 | 8 | — | 0260-volume.js |
| aboutValue | 19450 | 1 | — | 0260-volume.js |
| computeVolume | 19453 | 32 | — | 0260-volume.js |
| encOffer | 19488 | 9 | — | 0260-volume.js |
| computeSurface | 19499 | 71 | — | 0260-volume.js |
| encD | 19593 | 1 | — | 0260-volume.js |
| encGrid | 19595 | 5 | — | 0260-volume.js |
| encParts | 19601 | 22 | — | 0260-volume.js |
| encEdge | 19625 | 14 | — | 0260-volume.js |
| nearSimples | 19640 | 12 | — | 0260-volume.js |
| nearSimple | 19652 | 1 | — | 0260-volume.js |
| shiftSq | 19654 | 1 | — | 0260-volume.js |
| encValues | 19656 | 1 | — | 0260-volume.js |
| encRound | 19658 | 39 | — | 0260-volume.js |
| encRect | 19699 | 33 | — | 0260-volume.js |
| encSum | 19734 | 28 | — | 0260-volume.js |
| encNumeric | 19764 | 6 | — | 0260-volume.js |
| encText | 19771 | 12 | — | 0260-volume.js |
| encExpr | 19785 | 13 | — | 0260-volume.js |
| encIntegral | 19800 | 20 | — | 0260-volume.js |
| encRegion | 19823 | 34 | — | 0260-volume.js |
| computeEnclosed | 19858 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 19948 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 19949 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 19962 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 19974 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 19995 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 19997 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 20097 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 20170 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 20187 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 20187 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 20189 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 20197 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 20212 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 20220 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 20226 | 33 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 20261 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 20271 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 20283 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 20367 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 20373 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 20382 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 20461 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 20463 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 20472 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 20497 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 20528 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 20594 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 20614 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 20627 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 20638 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 20639 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 20645 | 1 | — | 0280-samples-for-the-graphs.js |
| lifeNum | 20703 | 1 | — | 0280-samples-for-the-graphs.js |
| bigCash | 20704 | 1 | — | 0280-samples-for-the-graphs.js |
| smallCash | 20704 | 1 | — | 0280-samples-for-the-graphs.js |
| saved | 20705 | 1 | — | 0280-samples-for-the-graphs.js |
| monthly | 20706 | 1 | — | 0280-samples-for-the-graphs.js |
| braked | 20707 | 1 | — | 0280-samples-for-the-graphs.js |
| dayHours | 20708 | 1 | — | 0280-samples-for-the-graphs.js |
| graphCards | 20745 | 13 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 20759 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 20760 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 20766 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 20790 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 20799 | 22 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 20834 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 20841 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 20844 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 20851 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 20869 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 20876 | 18 | — | 0290-3d-plot-1.js |
| keptLines | 20904 | 6 | — | 0290-3d-plot-1.js |
| hexRgb | 20910 | 1 | — | 0290-3d-plot-1.js |
| build3d | 20911 | 189 | — | 0290-3d-plot-1.js |
| zRange3d | 21101 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 21114 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 21164 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 21172 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 21188 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 21222 | 16 | — | 0290-3d-plot-1.js |
| realHost | 21240 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 21241 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 21248 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 21254 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 21266 | 5 | — | 0290-3d-plot-1.js |
| openReal | 21271 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 21286 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 21305 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 21326 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 21376 | 10 | — | 0290-3d-plot-1.js |
| labText | 21387 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 21390 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 21391 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 21402 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 21417 | 4 | — | 0290-3d-plot-1.js |
| startFill | 21422 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 21441 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 21456 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 21485 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 21487 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 21489 | 1 | — | 0290-3d-plot-1.js |
| digits | 21491 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 21501 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 21505 | 5 | — | 0290-3d-plot-1.js |
| digRound | 21512 | 29 | — | 0290-3d-plot-1.js |
| digText | 21542 | 8 | — | 0290-3d-plot-1.js |
| digPic | 21551 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 21553 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 21555 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 21559 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 21571 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 21651 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 21660 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 21676 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 21683 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 21856 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 21883 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 21912 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 21933 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 21945 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 21958 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 21971 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 22029 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 22032 | 12 | — | 0290-3d-plot-1.js |
| specRims | 22061 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 22139 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 22170 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 22211 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 22256 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 22263 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 22269 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 22278 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 22283 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 22289 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 22290 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 22291 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 22295 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 22296 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 22297 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 22305 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 22357 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 22381 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 22438 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 22468 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 22501 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 22525 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 22532 | 58 | — | 0300-3d-plot-2.js |
| smoothStep | 22591 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 22598 | 177 | — | 0300-3d-plot-2.js |
| matLook | 22809 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 22828 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 22871 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 22874 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 22875 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 22877 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 22881 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 22887 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 23002 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 23051 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 23071 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 23206 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 23219 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 23276 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 23397 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 23562 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 23605 | 196 | EXPT | 0310-3d-plot-3.js |
| startGrow | 23806 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 23827 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 23829 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 23840 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 23859 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 23890 | 1 | — | 0310-3d-plot-3.js |
| pp | 23892 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 23895 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 23902 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 23912 | 5 | — | 0310-3d-plot-3.js |
| earClip | 23919 | 32 | — | 0310-3d-plot-3.js |
| revolve | 23957 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 23997 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 24005 | 5 | — | 0310-3d-plot-3.js |
| extrude | 24012 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 24042 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 24044 | 5 | — | 0310-3d-plot-3.js |
| headPts | 24051 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 24068 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 24082 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 24157 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 24272 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 24342 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 24371 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 24424 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 24449 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 24508 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 24520 | 251 | — | 0310-3d-plot-3.js |
| modelData | 24772 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 24776 | 786 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 25563 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 25576 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 25597 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 25628 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 25848 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 25849 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 25851 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 25860 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 25861 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 25863 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 25866 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 25867 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 25873 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 25884 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 25885 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 25898 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 25931 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 25945 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 25965 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 25988 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 26012 | 17 | — | 0330-shapes-area-length-volume.js |
| carlsonG | 26032 | 16 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 26049 | 4 | — | 0330-shapes-area-length-volume.js |
| geoNumber | 26054 | 4 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 26060 | 12 | — | 0330-shapes-area-length-volume.js |
| ellipsePerimeterNum | 26074 | 1 | — | 0330-shapes-area-length-volume.js |
| thinEllipse | 26075 | 10 | — | 0330-shapes-area-length-volume.js |
| tankTop | 26092 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 26118 | 11 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 26132 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 26156 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 26169 | 24 | — | 0330-shapes-area-length-volume.js |
| openShapes | 26196 | 533 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 26739 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 26745 | 1 | — | 0340-solid-from-a-profile.js |
| pfRises | 26749 | 1 | — | 0340-solid-from-a-profile.js |
| pfDec | 26750 | 1 | — | 0340-solid-from-a-profile.js |
| pfFrom | 26751 | 5 | — | 0340-solid-from-a-profile.js |
| pfPoints | 26757 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 26776 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 26834 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 26838 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 26844 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 26852 | 13 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 26865 | 202 | — | 0340-solid-from-a-profile.js |
| openStlSheet | 27070 | 50 | sheetResolve | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 27127 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 27130 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 27133 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 27134 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 27135 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 27161 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 27168 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 27180 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 27189 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 27209 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 27232 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 27238 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 27242 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 27261 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 27299 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 27343 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 27377 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 27379 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 27380 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 27386 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 27388 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 27400 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 27413 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 27425 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 27436 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 27455 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 27468 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 27490 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 27497 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 27509 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 27514 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 27559 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 27587 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 27602 | 35 | — | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 27650 | 247 | — | 0370-volume-from-measured-values.js |
| showSphere | 27898 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 27923 | 14 | — | 0380-user-definitions.js |
| noteNames | 27938 | 10 | — | 0380-user-definitions.js |
| saveDefinition | 27957 | 8 | — | 0380-user-definitions.js |
| noArgument | 27966 | 1 | — | 0380-user-definitions.js |
| savedForm | 27968 | 5 | — | 0380-user-definitions.js |
| defineAgain | 27973 | 30 | — | 0380-user-definitions.js |
| renameDef | 28007 | 9 | — | 0380-user-definitions.js |
| keepSaved | 28018 | 5 | — | 0380-user-definitions.js |
| defsNow | 28056 | 4 | — | 0380-user-definitions.js |
| definitionBack | 28062 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 28078 | 1 | — | 0380-user-definitions.js |
| openDefs | 28079 | 154 | — | 0380-user-definitions.js |
| updateVarsBtn | 28234 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 28242 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 28261 | 9 | — | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 28289 | 1 | — | 0400-history-search-selection.js |
| foundLines | 28299 | 1 | — | 0400-history-search-selection.js |
| selectFound | 28300 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 28309 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 28320 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 28330 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 28374 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 28395 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 28407 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 28420 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 28433 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 28434 | 28 | — | 0400-history-search-selection.js |
| selKey | 28467 | 1 | — | 0400-history-search-selection.js |
| selJudge | 28468 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 28492 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 28517 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 28525 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 28554 | 6 | — | 0400-history-search-selection.js |
| sameUnit | 28561 | 12 | — | 0400-history-search-selection.js |
| numbersOf | 28575 | 15 | — | 0400-history-search-selection.js |
| selMore | 28590 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 28663 | 5 | — | 0400-history-search-selection.js |
| copySelected | 28668 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 28680 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 28681 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 28697 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 28706 | 24 | — | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 28736 | 12 | — | 0410-memory-keys.js |
| memDecimal | 28750 | 7 | — | 0410-memory-keys.js |
| showMemory | 28757 | 11 | — | 0410-memory-keys.js |
| memOp | 28774 | 18 | memory | 0410-memory-keys.js |
| unitNow | 28793 | 1 | — | 0410-memory-keys.js |
| memRecall | 28802 | 3 | — | 0410-memory-keys.js |
| memAdd | 28807 | 28 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS_231 | 28877 | 14 | — | 0420-what-is-new.js |
| NEWS_23 | 28891 | 17 | — | 0420-what-is-new.js |
| NEWS_221 | 28908 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 28913 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 28930 | 9 | — | 0420-what-is-new.js |
| newsOlder | 28940 | 5 | — | 0420-what-is-new.js |
| CARDS | 28947 | 7 | — | 0420-what-is-new.js |
| tryTextbook | 28955 | 5 | — | 0420-what-is-new.js |
| closeNews | 28962 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 28963 | 29 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 29007 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 29030 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 29031 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 29034 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 29045 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 29047 | 4 | — | 0430-display-digits-per-screen.js |
| deviceRegion | 29075 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 29081 | 7 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 29089 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 29094 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 29103 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 29153 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 29155 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 29171 | 6 | — | 0430-display-digits-per-screen.js |
| ruleDigits | 29181 | 7 | — | 0430-display-digits-per-screen.js |
| digitsMark | 29191 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| leastWhy | 29199 | 1 | — | 0430-display-digits-per-screen.js |
| fmtDigits | 29201 | 13 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 29222 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 29244 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 29262 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 29271 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 29288 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 29291 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 29297 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 29306 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 29316 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 29327 | 22 | — | 0430-display-digits-per-screen.js |
| roundedResult | 29352 | 4 | — | 0430-display-digits-per-screen.js |
| roundedSigns | 29356 | 5 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 29363 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 29384 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 29385 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 29399 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 29405 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 29411 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 29426 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 29530 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 29537 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 29565 | 4 | — | 0440-everyday-calculations.js |
| readBox | 29571 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 29580 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 29587 | 4 | — | 0440-everyday-calculations.js |
| monthsOf | 29594 | 1 | — | 0440-everyday-calculations.js |
| decOf | 29600 | 3 | — | 0440-everyday-calculations.js |
| decShown | 29605 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 29610 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 29611 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 29612 | 7 | — | 0440-everyday-calculations.js |
| numBox | 29621 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 29626 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 29637 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 29644 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 29668 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 29671 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 29688 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 29719 | 1 | — | 0440-everyday-calculations.js |
| taxRates | 29729 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 29734 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 29737 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 29740 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 29744 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 29755 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 29774 | 220 | — | 0440-everyday-calculations.js |
| showTable | 29996 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 30013 | 1 | — | 0440-everyday-calculations.js |
| csvText | 30015 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 30023 | 3 | — | 0440-everyday-calculations.js |
| linesOfCsv | 30027 | 7 | — | 0440-everyday-calculations.js |
| csvKeys | 30034 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 30043 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 30050 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 30057 | 14 | — | 0440-everyday-calculations.js |
| ROUNDING | 30080 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 30081 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 30085 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 30097 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 30111 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 30173 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 30206 | 79 | — | 0440-everyday-calculations.js |
| splitExact | 30293 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 30306 | 32 | — | 0440-everyday-calculations.js |
| fxOf | 30343 | 1 | — | 0440-everyday-calculations.js |
| fxMul | 30345 | 1 | — | 0440-everyday-calculations.js |
| fxPow | 30347 | 1 | — | 0440-everyday-calculations.js |
| fxRoot12 | 30350 | 6 | — | 0440-everyday-calculations.js |
| bigMoney | 30357 | 1 | — | 0440-everyday-calculations.js |
| grown | 30360 | 1 | — | 0440-everyday-calculations.js |
| openLoanTool | 30362 | 76 | — | 0440-everyday-calculations.js |
| yearLabel | 30441 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 30443 | 33 | — | 0440-everyday-calculations.js |
| investLine | 30482 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 30489 | 1 | — | 0445-everyday-calculations-2.js |
| money | 30491 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 30492 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 30494 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 30494 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 30496 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 30498 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 30501 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 30505 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 30505 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 30507 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 30508 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 30509 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 30511 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 30513 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 30526 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 30530 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 30531 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 30535 | 57 | — | 0445-everyday-calculations-2.js |
| buyLine | 30594 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 30604 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 30614 | 92 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 30712 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 30786 | 47 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 30835 | 76 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 30912 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 30956 | 10 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 30966 | 56 | — | 0445-everyday-calculations-2.js |
| eraOf | 31026 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 31033 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 31035 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 31055 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 31056 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 31057 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 31059 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 31062 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 31063 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 31109 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 31124 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 31128 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 31134 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 31140 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| CONV_KINDS | 31187 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 31203 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 31205 | 5 | — | 0460-statistics-1.js |
| statNum | 31211 | 12 | — | 0460-statistics-1.js |
| statNumAll | 31226 | 5 | — | 0460-statistics-1.js |
| statVal | 31235 | 4 | — | 0460-statistics-1.js |
| statPlain | 31247 | 3 | — | 0460-statistics-1.js |
| statTextTo | 31258 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 31270 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 31282 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 31295 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 31302 | 4 | — | 0460-statistics-1.js |
| statMedian | 31312 | 1 | — | 0460-statistics-1.js |
| statSum | 31316 | 5 | — | 0460-statistics-1.js |
| statOne | 31322 | 17 | — | 0460-statistics-1.js |
| allSame | 31342 | 1 | — | 0460-statistics-1.js |
| statLine | 31345 | 17 | — | 0460-statistics-1.js |
| statR2 | 31364 | 10 | — | 0460-statistics-1.js |
| statModels | 31375 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 31492 | 5 | — | 0460-statistics-1.js |
| noteAmount | 31506 | 1 | — | 0460-statistics-1.js |
| notePut | 31507 | 1 | — | 0460-statistics-1.js |
| noteSum | 31508 | 1 | — | 0460-statistics-1.js |
| cellPut | 31511 | 1 | — | 0460-statistics-1.js |
| cellSum | 31512 | 1 | — | 0460-statistics-1.js |
| noteExpand | 31513 | 21 | — | 0460-statistics-1.js |
| slipKey | 31562 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 31564 | 155 | — | 0460-statistics-1.js |
| importDecode | 31736 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 31754 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 31775 | 7 | — | 0460-statistics-1.js |
| importParse | 31783 | 33 | — | 0460-statistics-1.js |
| importFailText | 31816 | 12 | — | 0460-statistics-1.js |
| messageSheet | 31830 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 31845 | 74 | statImport | 0460-statistics-1.js |
| openImportFile | 31921 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 31945 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 31951 | 2 | — | 0460-statistics-1.js |
| noteWord | 31955 | 1 | — | 0460-statistics-1.js |
| noteUses | 31957 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 31971 | 685 | statImport | 0460-statistics-1.js |
| statLgamma | 32661 | 9 | — | 0470-statistics-2.js |
| DISTS | 32671 | 7 | — | 0470-statistics-2.js |
| distCheck | 32680 | 7 | — | 0470-statistics-2.js |
| distPdf | 32688 | 14 | — | 0470-statistics-2.js |
| distMoments | 32723 | 7 | — | 0470-statistics-2.js |
| distRange | 32730 | 8 | — | 0470-statistics-2.js |
| distExpr | 32744 | 14 | — | 0470-statistics-2.js |
| chisqQuantile | 32759 | 12 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 32779 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 32822 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 32850 | 15 | — | 0470-statistics-2.js |
| niceTicks | 32866 | 8 | — | 0470-statistics-2.js |
| tickNum | 32874 | 1 | — | 0470-statistics-2.js |
| binStep | 32878 | 10 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 32889 | 1 | — | 0470-statistics-2.js |
| fitLocked | 32891 | 1 | — | 0470-statistics-2.js |
| statsNow | 32897 | 1 | — | 0470-statistics-2.js |
| statsWith | 32904 | 7 | — | 0470-statistics-2.js |
| statOneDec | 32916 | 20 | — | 0470-statistics-2.js |
| statSqrt | 32939 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 32953 | 750 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| fuelAsk | 33707 | 4 | — | 0470-statistics-2.js |
| fuelQuot | 33713 | 5 | — | 0470-statistics-2.js |
| unitKind | 33731 | 1 | — | 0470-statistics-2.js |
| convUnits | 33734 | 1 | — | 0470-statistics-2.js |
| unitShort | 33736 | 1 | — | 0470-statistics-2.js |
| unitName | 33738 | 1 | — | 0470-statistics-2.js |
| unitMeasures | 33740 | 1 | — | 0470-statistics-2.js |
| unitKindName | 33741 | 1 | — | 0470-statistics-2.js |
| unitGroup | 33743 | 1 | — | 0470-statistics-2.js |
| unitBeside | 33745 | 4 | — | 0470-statistics-2.js |
| plainText | 33755 | 1 | — | 0470-statistics-2.js |
| currencyPlaces | 33757 | 6 | — | 0470-statistics-2.js |
| currencySign | 33764 | 6 | — | 0470-statistics-2.js |
| unitFlag | 33771 | 1 | — | 0470-statistics-2.js |
| usualUnits | 33773 | 2 | — | 0470-statistics-2.js |
| lastUnits | 33776 | 1 | — | 0470-statistics-2.js |
| unitParts | 33778 | 13 | — | 0470-statistics-2.js |
| unitWords | 33792 | 1 | — | 0470-statistics-2.js |
| unitFind | 33794 | 21 | — | 0470-statistics-2.js |
| pickUnit | 33816 | 33 | — | 0470-statistics-2.js |
| openConverter | 33851 | 5 | — | 0470-statistics-2.js |
| convertPane | 33863 | 6 | — | 0470-statistics-2.js |
| buildConverter | 33870 | 258 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 34334 | 1 | — | 0480-tools-1.js |
| toolMatches | 34335 | 6 | — | 0480-tools-1.js |
| toolTexts | 34346 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 34359 | 1 | — | 0480-tools-1.js |
| loadIT0 | 34368 | 4 | — | 0480-tools-1.js |
| toolMoment | 34377 | 1 | — | 0480-tools-1.js |
| toolCopy | 34378 | 1 | — | 0480-tools-1.js |
| toolKeep | 34379 | 1 | — | 0480-tools-1.js |
| toolMemo | 34381 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 34382 | 1 | — | 0480-tools-1.js |
| itApi | 34383 | 8 | — | 0480-tools-1.js |
| loadCAD | 34392 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 34398 | 4 | — | 0480-tools-1.js |
| cadApi | 34402 | 12 | — | 0480-tools-1.js |
| openCAD | 34414 | 4 | — | 0480-tools-1.js |
| pickCad | 34420 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 34445 | 8 | — | 0480-tools-1.js |
| cadArrived | 34453 | 26 | — | 0480-tools-1.js |
| loadAR | 34480 | 1 | — | 0480-tools-1.js |
| loadAR0 | 34483 | 4 | — | 0480-tools-1.js |
| arApi | 34489 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 34496 | 3 | — | 0480-tools-1.js |
| loadTech | 34502 | 4 | — | 0480-tools-1.js |
| jsonOf | 34506 | 1 | — | 0480-tools-1.js |
| techApi | 34507 | 23 | — | 0480-tools-1.js |
| openTech | 34530 | 3 | — | 0480-tools-1.js |
| openToolLine | 34534 | 1 | — | 0480-tools-1.js |
| itKindOf | 34539 | 17 | — | 0480-tools-1.js |
| itWork | 34556 | 4 | — | 0480-tools-1.js |
| itPreview | 34561 | 8 | — | 0480-tools-1.js |
| itCommit | 34570 | 13 | — | 0480-tools-1.js |
| updateItBand | 34586 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 34602 | 3 | — | 0480-tools-1.js |
| useTool | 34605 | 11 | — | 0480-tools-1.js |
| toolRow | 34616 | 5 | — | 0480-tools-1.js |
| openTools | 34621 | 57 | — | 0480-tools-1.js |
| PH_CATS | 34687 | 2 | — | 0480-tools-1.js |
| PV | 34690 | 23 | — | 0480-tools-1.js |
| PHYS | 34715 | 146 | — | 0480-tools-1.js |
| sigDigits | 34862 | 8 | — | 0480-tools-1.js |
| sigRound | 34874 | 17 | — | 0480-tools-1.js |
| unitShow | 34892 | 1 | — | 0480-tools-1.js |
| supNum | 34893 | 1 | — | 0480-tools-1.js |
| unitDim | 34896 | 8 | — | 0480-tools-1.js |
| closedExpr | 34907 | 1 | — | 0480-tools-1.js |
| physValue | 34908 | 16 | — | 0480-tools-1.js |
| physParse | 34925 | 6 | — | 0480-tools-1.js |
| physAsk | 34944 | 1 | — | 0480-tools-1.js |
| physGate | 34946 | 21 | — | 0480-tools-1.js |
| physSolve | 34967 | 52 | — | 0480-tools-1.js |
| openPhysicsTool | 35019 | 189 | — | 0480-tools-1.js |
| PR_UNITS | 35216 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 35217 | 1 | — | 0480-tools-1.js |
| prRng | 35220 | 5 | — | 0480-tools-1.js |
| prGcd | 35225 | 1 | — | 0480-tools-1.js |
| prQ | 35226 | 1 | — | 0480-tools-1.js |
| prQtext | 35227 | 1 | — | 0480-tools-1.js |
| prPoly | 35230 | 9 | — | 0480-tools-1.js |
| prMake | 35240 | 75 | — | 0480-tools-1.js |
| prSteps | 35316 | 1 | — | 0480-tools-1.js |
| prAsk | 35317 | 6 | — | 0480-tools-1.js |
| prAnswer | 35324 | 8 | — | 0480-tools-1.js |
| prParts | 35333 | 7 | — | 0480-tools-1.js |
| prJudge | 35341 | 23 | — | 0480-tools-1.js |
| prHint | 35365 | 11 | — | 0480-tools-1.js |
| prRedo | 35376 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 35377 | 1 | — | 0480-tools-1.js |
| prRedoDel | 35378 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 35382 | 2 | — | 0480-tools-1.js |
| prIsIT | 35384 | 1 | — | 0480-tools-1.js |
| prSub | 35385 | 1 | — | 0480-tools-1.js |
| prGroup4 | 35386 | 1 | — | 0480-tools-1.js |
| prMakeIT | 35387 | 76 | — | 0480-tools-1.js |
| prAskIT | 35463 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 35489 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 35501 | 18 | — | 0480-tools-1.js |
| prHintIT | 35520 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 35548 | 32 | — | 0480-tools-1.js |
| itGoName | 35696 | 6 | — | 0490-tools-2.js |
| itGo | 35702 | 4 | — | 0490-tools-2.js |
| itIndexInto | 35707 | 23 | — | 0490-tools-2.js |
| openITIndex | 35730 | 12 | — | 0490-tools-2.js |
| prPrintPage | 35744 | 13 | — | 0490-tools-2.js |
| prPrint | 35757 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 35767 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 35877 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 35961 | 1 | — | 0490-tools-2.js |
| cardOf | 35970 | 1 | — | 0490-tools-2.js |
| levelName | 35971 | 1 | — | 0490-tools-2.js |
| openLearn | 35972 | 30 | — | 0490-tools-2.js |
| cardGraph | 36003 | 37 | — | 0490-tools-2.js |
| cardExample | 36044 | 18 | — | 0490-tools-2.js |
| cardSection | 36062 | 1 | — | 0490-tools-2.js |
| symLearned | 36079 | 1 | — | 0490-tools-2.js |
| symDictInto | 36080 | 25 | — | 0490-tools-2.js |
| symExample | 36109 | 7 | — | 0490-tools-2.js |
| symSlider | 36117 | 28 | — | 0490-tools-2.js |
| openSymCard | 36146 | 25 | — | 0490-tools-2.js |
| openSymPractice | 36173 | 33 | — | 0490-tools-2.js |
| openCard | 36207 | 34 | — | 0490-tools-2.js |
| autoArgs | 36242 | 1 | — | 0490-tools-2.js |
| openAutoCard | 36243 | 27 | — | 0490-tools-2.js |
| keyWhere | 36274 | 8 | — | 0490-tools-2.js |
| howShown | 36282 | 1 | — | 0490-tools-2.js |
| howGo | 36283 | 1 | — | 0490-tools-2.js |
| howRow | 36284 | 9 | — | 0490-tools-2.js |
| cardForLine | 36294 | 24 | — | 0490-tools-2.js |
| cardKeys | 36319 | 1 | — | 0490-tools-2.js |
| cardHow | 36324 | 7 | — | 0490-tools-2.js |
| lsE | 36332 | 1 | — | 0490-tools-2.js |
| lsS | 36333 | 1 | — | 0490-tools-2.js |
| ownText | 36335 | 1 | — | 0490-tools-2.js |
| lessonFill | 36346 | 10 | — | 0490-tools-2.js |
| prHow | 36358 | 1 | — | 0490-tools-2.js |
| unitSheet | 36361 | 10 | — | 0490-tools-2.js |
| newestLine | 36374 | 1 | — | 0490-tools-2.js |
| openToolId | 36375 | 1 | — | 0490-tools-2.js |
| open3dTry | 36376 | 7 | — | 0490-tools-2.js |
| needLine | 36383 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 36384 | 36 | — | 0490-tools-2.js |
| openAppCard | 36420 | 9 | — | 0490-tools-2.js |
| ownFormulas | 36439 | 4 | — | 0490-tools-2.js |
| openAreaTool | 36444 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 36452 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 36464 | 8 | — | 0500-lists.js |
| openLists | 36472 | 6 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 36496 | 2 | — | 0510-result-actions.js |
| copyActs | 36498 | 1 | — | 0510-result-actions.js |
| valueSheet | 36499 | 6 | — | 0510-result-actions.js |
| resultSheet | 36513 | 11 | — | 0510-result-actions.js |
| shownToEngine | 36526 | 7 | — | 0510-result-actions.js |
| keepResult | 36541 | 8 | — | 0510-result-actions.js |
| keepResultLine | 36551 | 51 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 36727 | 208 | S, lastSaved | 0520-settings.js |
| settingsChanged | 36935 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| chipNeeded | 36977 | 1 | — | 0520-settings.js |
| updateChips | 36978 | 12 | — | 0520-settings.js |
| fitBar | 36998 | 6 | — | 0520-settings.js |
| fitEntry | 37023 | 27 | — | 0520-settings.js |
| fieldInSight | 37052 | 6 | — | 0520-settings.js |
| setPrecisionNow | 37062 | 10 | — | 0520-settings.js |
| precisionOther | 37073 | 6 | — | 0520-settings.js |
| cycle | 37079 | 7 | — | 0520-settings.js |
| quickNow | 37090 | 1 | — | 0520-settings.js |
| quickSheet | 37091 | 21 | sheetResolve | 0520-settings.js |
| setQuick | 37113 | 6 | — | 0520-settings.js |
| saveSettings | 37124 | 7 | lastSaved | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 37142 | 5 | — | 0530-about.js |
| shareApp | 37148 | 6 | — | 0530-about.js |
| sendFeedback | 37156 | 9 | — | 0530-about.js |
| openAbout | 37165 | 51 | — | 0530-about.js |
| loadLicenses | 37217 | 10 | — | 0530-about.js |
| openLicenses | 37227 | 25 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 37256 | 1 | — | 0540-pro.js |
| proPrompt | 37262 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 37299 | 5 | — | 0540-pro.js |
| openTerms | 37307 | 1 | — | 0540-pro.js |
| cautionLine | 37313 | 4 | — | 0540-pro.js |
| joinSentences | 37318 | 4 | — | 0540-pro.js |
| PRO_FIXED | 37323 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 37335 | 1 | — | 0540-pro.js |
| PRO_LINE | 37337 | 24 | — | 0540-pro.js |
| PRO_INFO | 37362 | 32 | — | 0540-pro.js |
| proFeatures | 37398 | 7 | — | 0540-pro.js |
| proIco | 37428 | 6 | — | 0540-pro.js |
| freeFeatures | 37435 | 6 | — | 0540-pro.js |
| openPro | 37441 | 7 | — | 0540-pro.js |
| proStrip | 37452 | 18 | — | 0540-pro.js |
| fillPro | 37470 | 78 | — | 0540-pro.js |
| buyPro | 37548 | 4 | — | 0540-pro.js |
| restorePro | 37552 | 5 | — | 0540-pro.js |
| proChanged | 37558 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 37574 | 30 | — | 0550-export.js |
| plainNumber | 37609 | 4 | — | 0550-export.js |
| clearHistImport | 37621 | 4 | histImport | 0550-export.js |
| importHistory | 37625 | 6 | histImport | 0550-export.js |
| csvContext | 37646 | 6 | — | 0550-export.js |
| readContext | 37652 | 13 | — | 0550-export.js |
| mapSnapshot | 37665 | 1 | — | 0550-export.js |
| fitFormOk | 37670 | 1 | — | 0550-export.js |
| histArith | 37671 | 1 | — | 0550-export.js |
| histValueOk | 37672 | 1 | — | 0550-export.js |
| saysExact | 37675 | 1 | — | 0550-export.js |
| keptValueOk | 37676 | 1 | — | 0550-export.js |
| histDec | 37684 | 1 | — | 0550-export.js |
| histKindCell | 37692 | 1 | — | 0550-export.js |
| histValueCell | 37700 | 1 | — | 0550-export.js |
| histSolFits | 37703 | 9 | — | 0550-export.js |
| histValueFits | 37715 | 21 | — | 0550-export.js |
| histToolFromFile | 37740 | 15 | — | 0550-export.js |
| exprForm | 37759 | 1 | — | 0550-export.js |
| histKeyExpr | 37760 | 1 | — | 0550-export.js |
| histFromComma | 37762 | 7 | — | 0550-export.js |
| histFromFile | 37773 | 6 | — | 0550-export.js |
| histExprFromFile | 37782 | 4 | — | 0550-export.js |
| histMinute | 37788 | 1 | — | 0550-export.js |
| histFileSame | 37801 | 23 | — | 0550-export.js |
| histAnswerKey | 37827 | 6 | — | 0550-export.js |
| histSameLine | 37836 | 2 | — | 0550-export.js |
| renumberRead | 37842 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 37857 | 6 | — | 0550-export.js |
| parseHistoryFile | 37864 | 98 | — | 0550-export.js |
| histCsvKey | 37987 | 1 | — | 0550-export.js |
| readHistoryFile | 37996 | 85 | histPinned | 0550-export.js |
| historyFileText | 38085 | 1 | — | 0550-export.js |
| exportHistory | 38088 | 18 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 38112 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 38117 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 38125 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 38135 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 38141 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 38150 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 38168 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 38198 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 38221 | 7 | — | 0560-quick-ways-into-the.js |
| saveText | 38233 | 11 | savingWhat | 0560-quick-ways-into-the.js |
| fileSaved | 38244 | 15 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 38282 | 7 | — | 0570-back-pause.js |
| resetKeys | 38293 | 5 | — | 0570-back-pause.js |
| resetSheet | 38298 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 38323 | 12 | — | 0570-back-pause.js |
| undoReady | 38337 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 38341 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 38343 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 38346 | 7 | — | 0570-back-pause.js |
| resetAll | 38353 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 38383 | 5 | — | 0570-back-pause.js |
| putBackDefs | 38392 | 23 | — | 0570-back-pause.js |
| defsOf | 38415 | 1 | — | 0570-back-pause.js |
| namesGone | 38417 | 10 | — | 0570-back-pause.js |
| putBackLater | 38430 | 7 | — | 0570-back-pause.js |
| lostSheet | 38439 | 10 | — | 0570-back-pause.js |
| resetUndo | 38449 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 38510 | 7 | — | 0570-back-pause.js |
| backupPartOf | 38519 | 4 | — | 0570-back-pause.js |
| plainObj | 38523 | 1 | — | 0570-back-pause.js |
| keptInner | 38525 | 1 | — | 0570-back-pause.js |
| nameOk | 38527 | 1 | — | 0570-back-pause.js |
| textOk | 38528 | 1 | — | 0570-back-pause.js |
| defVarOk | 38529 | 1 | — | 0570-back-pause.js |
| defFuncOk | 38530 | 1 | — | 0570-back-pause.js |
| symIdsOk | 38533 | 2 | — | 0570-back-pause.js |
| backupValue | 38536 | 57 | — | 0570-back-pause.js |
| backupCheck | 38596 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 38645 | 4 | — | 0570-back-pause.js |
| utf8Size | 38670 | 10 | — | 0570-back-pause.js |
| megabytes | 38680 | 1 | — | 0570-back-pause.js |
| groupedInt | 38681 | 1 | — | 0570-back-pause.js |
| backupOver | 38683 | 35 | — | 0570-back-pause.js |
| backupData | 38719 | 24 | — | 0570-back-pause.js |
| backupExport | 38743 | 31 | — | 0570-back-pause.js |
| backupSaved | 38775 | 12 | — | 0570-back-pause.js |
| backupImportPick | 38789 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 38807 | 13 | — | 0570-back-pause.js |
| backupArrived | 38821 | 7 | — | 0570-back-pause.js |
| backupSheet | 38829 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 38859 | 1 | — | 0570-back-pause.js |
| defineEach | 38861 | 13 | — | 0570-back-pause.js |
| backupApply | 38874 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 38925 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 38926 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 38959 | 3 | — | 0580-boot.js |
| activeSkin | 38962 | 1 | — | 0580-boot.js |
| skinFace | 38964 | 6 | — | 0580-boot.js |
| openSettingAt | 38971 | 8 | — | 0580-boot.js |
| openThemes | 38980 | 5 | — | 0580-boot.js |
| closeSkinTip | 38990 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 38991 | 21 | skinTip | 0580-boot.js |
| tellBars | 39015 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 39025 | 7 | — | 0580-boot.js |
| addKeyHint | 39033 | 4 | — | 0580-boot.js |
| syncKeyHints | 39037 | 6 | — | 0580-boot.js |
| fitKeyHints | 39045 | 13 | — | 0580-boot.js |
| applyTheme | 39059 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 39090 | 18 | ratesTime | 0580-boot.js |
| localizeStatic | 39115 | 19 | — | 0580-boot.js |
| chooseLanguage | 39137 | 5 | — | 0580-boot.js |
| langAutoLabel | 39143 | 5 | — | 0580-boot.js |
| langAutoNote | 39148 | 1 | — | 0580-boot.js |
| setLanguage | 39149 | 25 | — | 0580-boot.js |
| boot | 39198 | 29 | — | 0580-boot.js |
| startupMark | 39232 | 8 | — | 0580-boot.js |
| startEngine | 39240 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
