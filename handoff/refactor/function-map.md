# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 39,260、ページの関数の一番上の関数 1,803、共有の変数（let）124。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 24752 | 786 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 32912 | 750 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 31930 | 685 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 26172 | 533 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5753 | 270 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| buildConverter | 33825 | 258 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| modelOverlay | 24496 | 251 | 3D plot | 0310-3d-plot-3.js |
| openSections | 27626 | 247 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| simpleTool | 29733 | 220 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openPlot | 14821 | 213 | sliders (1.15.0) | 0190-sliders.js |
| openSettings | 36682 | 208 | settings | 0520-settings.js |
| curveSolidShape | 18204 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 26841 | 202 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 23581 | 196 | 3D plot | 0310-3d-plot-3.js |
| openWhole | 9725 | 191 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 20887 | 189 | 3D plot | 0290-3d-plot-1.js |
| openPhysicsTool | 34974 | 189 | tools | 0480-tools-1.js |
| surfacePaint | 22574 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 21659 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 18427 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| applyHistEdit | 12243 | 161 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| liquidMesh | 23373 | 161 | 3D plot | 0300-3d-plot-2.js |
| notePasteRead | 31523 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 28055 | 154 | user definitions | 0380-user-definitions.js |
| buildVolume3d | 18991 | 146 | volume (3D graph) | 0260-volume.js |
| PHYS | 34670 | 146 | tools | 0480-tools-1.js |
| revShells | 17683 | 145 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| buildRevolution | 17947 | 143 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| casTry | 5056 | 142 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| setupPlotGestures | 15525 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 12413 | 20 | 18 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1888 | 7 | 10 | addToolLine, commitWork, keepResultLine, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2883 | 17 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| histNo | 1710 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 11467 | 40 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1895 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2388 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| ratesTime | 28236 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 8840 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2850 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 28349 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 31802 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1892 | 57 | 2 | keepLine, releaseKept |
| histSel | 1870 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1897 | 8 | 2 | liveCell, liveCellOff |
| page | 2179 | 8 | 2 | setPage, settingsChanged |
| sugData | 13563 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1872 | 5 | 2 | memAdd, memOp |
| backupTip | 38879 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1870 | 4 | 2 | closeNews, showNews |
| fromBand | 1898 | 4 | 2 | hideFromBand, showFromBand |
| committing | 5675 | 4 | 2 | commit, commitWork |
| stopping | 5675 | 4 | 2 | commit, commitWork |
| ansLater | 571 | 3 | 2 | ansAgain, ansBack |
| skinTip | 38944 | 3 | 2 | closeSkinTip, maybeSkinTip |
| toastTimer | 349 | 2 | 2 | hideToast, toast |
| histQuery | 1870 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1897 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1968 | 2 | 2 | autoFold, foldKeys |
| refitT | 866 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 950 | 1 | 2 | openSettings, saveSettings |
| livePending | 1896 | 1 | 2 | exprChanged, showPreview |
| previewAgain | 3603 | 1 | 2 | runPreview, stopPreview |
| commitWaiting | 5675 | 1 | 2 | commitWork, startEngine |
| nextOpts | 12902 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 13563 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 37573 | 1 | 2 | clearHistImport, importHistory |
| savingWhat | 38187 | 1 | 2 | fileSaved, saveText |
| S | 915 | 81 | 1 | openSettings |
| NF | 982 | 46 | 1 | applyNumFmt |
| commaMode | 982 | 30 | 1 | applyNumFmt |
| engineReady | 3603 | 11 | 1 | startEngine |
| ansNos | 1728 | 10 | 1 | setAnsNos |
| PRO | 1268 | 6 | 1 | proChanged |
| dualKeys | 2388 | 6 | 1 | applyDualKeys |
| keysFolded | 2432 | 6 | 1 | foldKeys |
| rpnKeys | 2343 | 5 | 1 | buildKeypad |
| histTouching | 1911 | 4 | 1 | histTouchEnd |
| digitsSeen | 29149 | 4 | 1 | digitsMark |
| histReveal | 1901 | 3 | 1 | revealHistLine |
| pinch | 2028 | 3 | 1 | bindPinch |
| engineName | 37087 | 3 | 1 | startEngine |
| ansFromPage | 581 | 2 | 1 | setAnsFromPage |
| liveRes | 1896 | 2 | 1 | showPreview |
| progEl | 2560 | 2 | 1 | progBand |
| rpnEl | 2760 | 2 | 1 | rpnPaint |
| previewTimer | 3603 | 2 | 1 | exprChanged |
| busyTimer | 5675 | 2 | 1 | commitWork |
| flashTimer | 6046 | 2 | 1 | flashRecorded |
| iRad | 15936 | 2 | 1 | computeCurveSolid |

## 部分ごとの関数


### helpers

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| tr | 339 | 1 | — | 0020-helpers.js |
| trf | 342 | 1 | — | 0020-helpers.js |
| vibrate | 347 | 1 | — | 0020-helpers.js |
| toast | 352 | 10 | toastTimer | 0020-helpers.js |
| heldNote | 381 | 5 | heldTimer | 0020-helpers.js |
| hideToast | 386 | 7 | toastTimer | 0020-helpers.js |
| copyText | 395 | 4 | — | 0020-helpers.js |
| openUrl | 399 | 4 | — | 0020-helpers.js |
| manualLang | 413 | 1 | — | 0020-helpers.js |
| manualUrl | 414 | 1 | — | 0020-helpers.js |
| manualPdf | 415 | 1 | — | 0020-helpers.js |
| loadManual | 416 | 11 | — | 0020-helpers.js |
| openManualWeb | 428 | 4 | — | 0020-helpers.js |
| openManual | 433 | 13 | — | 0020-helpers.js |
| renderManual | 446 | 33 | — | 0020-helpers.js |
| manualGo | 479 | 6 | — | 0020-helpers.js |

### bridge

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| pass | 537 | 1 | — | 0030-bridge.js |
| setAnsFromPage | 587 | 1 | ansFromPage | 0030-bridge.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| textMax | 844 | 1 | — | 0040-settings.js |
| clampText | 845 | 1 | — | 0040-settings.js |
| textFactor | 846 | 1 | — | 0040-settings.js |
| textScale | 847 | 1 | — | 0040-settings.js |
| histScale | 848 | 1 | — | 0040-settings.js |
| wrapMode | 856 | 1 | — | 0040-settings.js |
| wrapChars | 857 | 1 | — | 0040-settings.js |
| applyWrap | 858 | 5 | — | 0040-settings.js |
| applyTextSize | 867 | 16 | fitScales, refitT | 0040-settings.js |
| refitLines | 883 | 5 | refitT | 0040-settings.js |
| setTextFactor | 890 | 8 | — | 0040-settings.js |

### number format

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| deviceLocale | 964 | 4 | — | 0050-number-format.js |
| localeFormat | 971 | 11 | — | 0050-number-format.js |
| groupLike | 989 | 14 | — | 0050-number-format.js |
| applyNumFmt | 1004 | 5 | NF, commaMode | 0050-number-format.js |
| mapSeps | 1043 | 14 | — | 0050-number-format.js |
| isDigit | 1057 | 1 | — | 0050-number-format.js |
| ungroupDots | 1063 | 5 | — | 0050-number-format.js |
| unApart | 1071 | 1 | — | 0050-number-format.js |
| toInternal | 1072 | 12 | — | 0050-number-format.js |
| basedPoint | 1085 | 1 | — | 0050-number-format.js |
| toDisplay | 1090 | 1 | — | 0050-number-format.js |
| answerDisplay | 1092 | 1 | — | 0050-number-format.js |
| withSigns | 1093 | 7 | — | 0050-number-format.js |
| displayed | 1100 | 8 | — | 0050-number-format.js |
| mathSource | 1125 | 13 | — | 0050-number-format.js |
| commaMath | 1139 | 17 | — | 0050-number-format.js |
| decSign | 1157 | 1 | — | 0050-number-format.js |
| digitSpaces | 1169 | 27 | — | 0050-number-format.js |
| groupedRun | 1199 | 11 | — | 0050-number-format.js |
| barsProblem | 1213 | 5 | — | 0050-number-format.js |
| formatProblem | 1219 | 37 | — | 0050-number-format.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| readPro | 1269 | 8 | — | 0060-pro.js |
| proOffered | 1277 | 1 | — | 0060-pro.js |
| hasPro | 1278 | 1 | — | 0060-pro.js |
| proGate | 1349 | 6 | — | 0060-pro.js |
| maxPrecision | 1355 | 1 | — | 0060-pro.js |
| try3dLeft | 1365 | 4 | — | 0060-pro.js |
| can3d | 1369 | 1 | — | 0060-pro.js |
| may3d | 1371 | 1 | — | 0060-pro.js |
| open3dOk | 1373 | 6 | — | 0060-pro.js |
| startTry3d | 1379 | 6 | — | 0060-pro.js |
| endTry3d | 1386 | 7 | — | 0060-pro.js |
| showTry3d | 1393 | 1 | — | 0060-pro.js |
| trycadLeft | 1398 | 1 | — | 0060-pro.js |
| trycadMark | 1402 | 1 | — | 0060-pro.js |
| trycadWasOn | 1403 | 1 | — | 0060-pro.js |
| cadOk | 1404 | 12 | — | 0060-pro.js |
| endTrycad | 1416 | 6 | — | 0060-pro.js |
| left3d | 1424 | 6 | — | 0060-pro.js |
| reviewApi | 1454 | 4 | — | 0060-pro.js |
| reviewRec | 1458 | 1 | — | 0060-pro.js |
| installTime | 1466 | 6 | — | 0060-pro.js |
| reviewWhy | 1473 | 22 | — | 0060-pro.js |
| reviewMoment | 1496 | 6 | — | 0060-pro.js |
| askReview | 1502 | 6 | — | 0060-pro.js |
| reviewNote | 1508 | 1 | — | 0060-pro.js |
| noteUse | 1514 | 5 | — | 0060-pro.js |
| countGoodAnswer | 1519 | 9 | — | 0060-pro.js |
| reviewDone | 1529 | 7 | — | 0060-pro.js |
| decimalsOnly | 1543 | 1 | — | 0060-pro.js |
| withFraction | 1545 | 1 | — | 0060-pro.js |
| optsFor | 1546 | 4 | — | 0060-pro.js |
| addNotes | 1553 | 4 | — | 0060-pro.js |
| exactBeside | 1560 | 4 | — | 0060-pro.js |
| plainerForms | 1564 | 19 | — | 0060-pro.js |
| engineOpts | 1583 | 7 | — | 0060-pro.js |
| timeLimit | 1615 | 3 | — | 0060-pro.js |

### history

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fitHistory | 1633 | 14 | — | 0070-history.js |
| histLineCheck | 1675 | 16 | — | 0070-history.js |
| validAnsNo | 1691 | 1 | — | 0070-history.js |
| histNoOf | 1709 | 1 | — | 0070-history.js |
| numberLines | 1712 | 6 | histNo | 0070-history.js |
| ansSkip | 1727 | 1 | — | 0070-history.js |
| setAnsNos | 1736 | 4 | ansNos | 0070-history.js |
| ansOf | 1742 | 13 | — | 0070-history.js |
| ansFollowHistory | 1757 | 9 | — | 0070-history.js |
| ansOfNow | 1767 | 7 | — | 0070-history.js |
| keepAsAns | 1776 | 15 | — | 0070-history.js |
| ansAgain | 1791 | 22 | ansLater | 0070-history.js |
| ansNowIndex | 1814 | 6 | — | 0070-history.js |
| ansNowAt | 1821 | 6 | — | 0070-history.js |
| toAsk | 1842 | 1 | — | 0070-history.js |
| askUses | 1843 | 16 | — | 0070-history.js |
| saveHistoryNow | 1860 | 1 | — | 0070-history.js |
| trimHistory | 1863 | 6 | — | 0070-history.js |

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
| noEndZeros | 4210 | 7 | — | 0090-elements-2.js |
| numberNodes | 4220 | 41 | — | 0090-elements-2.js |
| plainInto | 4262 | 14 | — | 0090-elements-2.js |
| groupText | 4282 | 14 | — | 0090-elements-2.js |
| mathWords | 4300 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 4364 | 8 | — | 0090-elements-2.js |
| mjRedraw | 4395 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 4432 | 7 | — | 0090-elements-2.js |
| showResult | 4439 | 20 | — | 0090-elements-2.js |
| showReply | 4459 | 1 | — | 0090-elements-2.js |
| fitLines | 4462 | 34 | — | 0090-elements-2.js |
| isMathWord | 4499 | 1 | — | 0090-elements-2.js |
| mathResult | 4502 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4713 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4714 | 6 | — | 0090-elements-2.js |
| argName | 4800 | 8 | — | 0090-elements-2.js |
| argNames | 4808 | 1 | — | 0090-elements-2.js |
| kindText | 4809 | 7 | — | 0090-elements-2.js |
| localMessage | 4818 | 16 | — | 0090-elements-2.js |
| sayable | 4842 | 1 | — | 0090-elements-2.js |
| POLE | 4843 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 4844 | 1 | — | 0090-elements-2.js |
| typedCall | 4846 | 4 | — | 0090-elements-2.js |
| TOO_LARGE | 4850 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 4861 | 1 | — | 0100-giac-1.js |
| casKind | 4865 | 4 | — | 0100-giac-1.js |
| lateReply | 4869 | 1 | — | 0100-giac-1.js |
| casUnsolved | 4871 | 10 | — | 0100-giac-1.js |
| typedDecimal | 4884 | 1 | — | 0100-giac-1.js |
| casApproxOnly | 4885 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 4895 | 7 | — | 0100-giac-1.js |
| casHint | 4903 | 13 | — | 0100-giac-1.js |
| casLoad | 4919 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 4923 | 9 | — | 0100-giac-1.js |
| casFailText | 4934 | 1 | — | 0100-giac-1.js |
| casPlain | 4941 | 1 | — | 0100-giac-1.js |
| casShownPlain | 4942 | 1 | — | 0100-giac-1.js |
| casPlainReply | 4947 | 6 | — | 0100-giac-1.js |
| casChecks | 4956 | 1 | — | 0100-giac-1.js |
| casSame | 4957 | 1 | — | 0100-giac-1.js |
| casClose | 4957 | 1 | — | 0100-giac-1.js |
| casBoolNum | 4958 | 1 | — | 0100-giac-1.js |
| casCheck | 4958 | 1 | — | 0100-giac-1.js |
| casPoleFail | 4965 | 26 | — | 0100-giac-1.js |
| casSidesFail | 4995 | 21 | — | 0100-giac-1.js |
| casAngled | 5021 | 1 | — | 0100-giac-1.js |
| giacPairExact | 5027 | 16 | — | 0100-giac-1.js |
| casSigned | 5046 | 9 | — | 0100-giac-1.js |
| casTry | 5056 | 142 | casUsed | 0100-giac-1.js |
| withGiac | 5204 | 21 | — | 0100-giac-1.js |
| undoneMessage | 5227 | 64 | — | 0100-giac-1.js |
| whyNone | 5292 | 6 | — | 0100-giac-1.js |
| topArgs | 5299 | 10 | — | 0100-giac-1.js |
| orderNote | 5311 | 3 | — | 0100-giac-1.js |
| INFINITE_SUM | 5314 | 1 | — | 0100-giac-1.js |
| engineForm | 5315 | 1 | — | 0100-giac-1.js |
| exactAgain | 5326 | 11 | — | 0100-giac-1.js |
| fixIntegral | 5337 | 32 | — | 0100-giac-1.js |
| QUANTITY | 5375 | 15 | — | 0100-giac-1.js |
| quantityName | 5390 | 1 | — | 0100-giac-1.js |
| dimText | 5392 | 12 | — | 0100-giac-1.js |
| mismatchNote | 5404 | 4 | — | 0100-giac-1.js |
| unitsNamed | 5414 | 11 | — | 0100-giac-1.js |
| targetOf | 5426 | 19 | — | 0100-giac-1.js |
| dimSum | 5446 | 1 | — | 0100-giac-1.js |
| powersOf | 5447 | 1 | — | 0100-giac-1.js |
| sourceOf | 5449 | 17 | — | 0100-giac-1.js |
| KIND_NAME | 5468 | 1 | — | 0100-giac-1.js |
| oneOfKinds | 5469 | 1 | — | 0100-giac-1.js |
| otherKind | 5470 | 1 | — | 0100-giac-1.js |
| nearKind | 5473 | 2 | — | 0100-giac-1.js |
| showUnitLine | 5525 | 25 | — | 0100-giac-1.js |
| showPreview | 5558 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 5570 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 5571 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 5572 | 39 | — | 0100-giac-1.js |
| inchHint | 5614 | 10 | — | 0100-giac-1.js |
| zeroPowIn | 5628 | 1 | — | 0100-giac-1.js |
| symbolNote | 5631 | 21 | — | 0100-giac-1.js |
| inNote | 5653 | 4 | — | 0100-giac-1.js |
| inchNote | 5657 | 10 | — | 0100-giac-1.js |
| cutMessage | 5668 | 6 | — | 0100-giac-1.js |
| fieldEnd | 5690 | 1 | — | 0100-giac-1.js |
| fieldStep | 5691 | 1 | — | 0100-giac-1.js |
| later | 5692 | 1 | — | 0100-giac-1.js |
| waits | 5693 | 1 | — | 0100-giac-1.js |
| commit | 5714 | 17 | committing, stopping | 0100-giac-1.js |
| sayNote | 5733 | 5 | — | 0100-giac-1.js |
| unanswered | 5740 | 7 | — | 0100-giac-1.js |
| exactCame | 5750 | 3 | — | 0100-giac-1.js |
| commitWork | 5753 | 270 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 6038 | 1 | — | 0100-giac-1.js |
| keptStale | 6039 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 6043 | 1 | — | 0100-giac-1.js |
| flashRecorded | 6047 | 8 | flashTimer | 0100-giac-1.js |
| keptShow | 6057 | 12 | — | 0100-giac-1.js |
| keepLine | 6069 | 37 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 6110 | 20 | — | 0100-giac-1.js |
| releaseKept | 6132 | 31 | kept | 0100-giac-1.js |
| keptRoom | 6164 | 1 | — | 0100-giac-1.js |
| keptCut | 6171 | 50 | — | 0100-giac-1.js |
| keptStillNewest | 6222 | 5 | — | 0100-giac-1.js |
| refreshDefined | 6247 | 15 | defCount | 0100-giac-1.js |
| saveArgs | 6280 | 16 | — | 0100-giac-1.js |
| definitionKept | 6298 | 23 | — | 0100-giac-1.js |
| definitionMade | 6321 | 11 | — | 0100-giac-1.js |
| setInput | 6332 | 12 | — | 0100-giac-1.js |
| hasAns | 6350 | 1 | — | 0110-giac-2.js |
| ansResolved | 6351 | 14 | — | 0110-giac-2.js |
| nativeFailed | 6372 | 7 | — | 0110-giac-2.js |
| announce | 6404 | 7 | — | 0110-giac-2.js |
| formBoxes | 6437 | 1 | — | 0110-giac-2.js |
| cfRow | 6439 | 1 | — | 0110-giac-2.js |
| cfCol | 6440 | 1 | — | 0110-giac-2.js |
| cfOp | 6441 | 1 | — | 0110-giac-2.js |
| cfBig | 6442 | 1 | — | 0110-giac-2.js |
| cfT | 6443 | 1 | — | 0110-giac-2.js |
| cfLbl | 6444 | 1 | — | 0110-giac-2.js |
| textWidth | 6544 | 1 | — | 0110-giac-2.js |
| cfTeX | 6546 | 1 | — | 0110-giac-2.js |
| renderTeX | 6547 | 4 | — | 0110-giac-2.js |
| scanBox | 6555 | 11 | — | 0110-giac-2.js |
| boxText | 6567 | 5 | — | 0110-giac-2.js |
| asUnknown | 6575 | 5 | — | 0110-giac-2.js |
| formUnknown | 6583 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 6585 | 9 | — | 0110-giac-2.js |
| formVar | 6595 | 5 | — | 0110-giac-2.js |
| formValue | 6600 | 10 | — | 0110-giac-2.js |
| eqNames | 6611 | 4 | — | 0110-giac-2.js |
| countEq | 6615 | 1 | — | 0110-giac-2.js |
| formProblems | 6617 | 36 | — | 0110-giac-2.js |
| formMissing | 6654 | 9 | — | 0110-giac-2.js |
| openForm | 6664 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6787 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6849 | 24 | — | 0110-giac-2.js |
| matrixLayout | 6873 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 6923 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 6927 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 6962 | 7 | — | 0110-giac-2.js |
| showCellPos | 6969 | 5 | — | 0110-giac-2.js |
| matrixExpr | 6974 | 27 | — | 0110-giac-2.js |
| equationsLayout | 7003 | 10 | — | 0110-giac-2.js |
| saveEqCells | 7013 | 1 | — | 0110-giac-2.js |
| buildEquations | 7014 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 7048 | 2 | — | 0110-giac-2.js |
| removeEquation | 7050 | 10 | — | 0110-giac-2.js |
| eqVarNames | 7061 | 6 | — | 0110-giac-2.js |
| eqSide | 7068 | 5 | — | 0110-giac-2.js |
| solveExpr | 7073 | 13 | — | 0110-giac-2.js |
| matrixProblem | 7087 | 4 | — | 0110-giac-2.js |
| closeForm | 7091 | 11 | editTarget | 0110-giac-2.js |
| formNext | 7103 | 4 | — | 0110-giac-2.js |
| focusBox | 7110 | 8 | editTarget | 0110-giac-2.js |
| formMove | 7119 | 11 | — | 0110-giac-2.js |
| formEnter | 7133 | 17 | — | 0110-giac-2.js |
| formChanged | 7150 | 68 | — | 0110-giac-2.js |
| revealResult | 7222 | 14 | — | 0110-giac-2.js |
| formInsert | 7237 | 17 | — | 0110-giac-2.js |
| formCalculate | 7254 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 7287 | 8 | — | 0110-giac-2.js |
| formRestore | 7295 | 8 | — | 0110-giac-2.js |
| formRemember | 7304 | 19 | — | 0110-giac-2.js |
| keepDraft | 7326 | 5 | — | 0110-giac-2.js |
| updateFormBar | 7331 | 5 | — | 0110-giac-2.js |
| formStep | 7337 | 14 | — | 0110-giac-2.js |
| formClear | 7351 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 7362 | 23 | — | 0110-giac-2.js |
| matrixCells | 7386 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 7396 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 7409 | 8 | — | 0110-giac-2.js |
| tableIn | 7426 | 18 | — | 0110-giac-2.js |
| splitRow | 7444 | 1 | — | 0110-giac-2.js |
| pasteValue | 7460 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 7468 | 10 | — | 0110-giac-2.js |
| pastedValues | 7479 | 7 | — | 0110-giac-2.js |
| pastedCells | 7487 | 8 | — | 0110-giac-2.js |
| pasteText | 7497 | 6 | — | 0110-giac-2.js |
| clipApi | 7506 | 1 | — | 0110-giac-2.js |
| clipShow | 7509 | 4 | — | 0110-giac-2.js |
| clipLook | 7513 | 8 | — | 0110-giac-2.js |
| clipPaste | 7521 | 11 | — | 0110-giac-2.js |
| pasteChoice | 7534 | 62 | — | 0110-giac-2.js |
| pastedExpr | 7603 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 7612 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 7641 | 27 | — | 0110-giac-2.js |
| parseBlock | 7669 | 14 | — | 0110-giac-2.js |
| matrixPaste | 7683 | 21 | — | 0110-giac-2.js |
| formPaste | 7704 | 28 | — | 0110-giac-2.js |
| splitTop | 7734 | 11 | — | 0110-giac-2.js |
| formFromExpr | 7745 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 7788 | 9 | — | 0110-giac-2.js |
| hasX | 7803 | 1 | — | 0110-giac-2.js |
| r6 | 7804 | 1 | — | 0110-giac-2.js |
| eqVars | 7805 | 4 | — | 0110-giac-2.js |
| formGraphable | 7809 | 19 | — | 0110-giac-2.js |
| resultNumbers | 7829 | 12 | — | 0110-giac-2.js |
| around | 7841 | 1 | — | 0110-giac-2.js |
| pairText | 7843 | 1 | — | 0110-giac-2.js |
| formGraph | 7844 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 7928 | 11 | — | 0120-giac-3.js |
| plotSystem | 7940 | 15 | — | 0120-giac-3.js |
| matrixRows | 7966 | 15 | — | 0120-giac-3.js |
| graphRoute | 7981 | 39 | — | 0120-giac-3.js |
| graphOf | 8020 | 23 | — | 0120-giac-3.js |
| graphLabel | 8044 | 2 | — | 0120-giac-3.js |
| plottable | 8051 | 3 | — | 0120-giac-3.js |
| updateNextBox | 8060 | 1 | — | 0120-giac-3.js |
| beforeClose | 8062 | 4 | — | 0120-giac-3.js |
| selectBox | 8068 | 17 | — | 0120-giac-3.js |
| firstPart | 8087 | 1 | — | 0120-giac-3.js |
| referenceParts | 8101 | 1 | — | 0120-giac-3.js |
| referenceText | 8102 | 1 | — | 0120-giac-3.js |
| replaceRefs | 8103 | 1 | — | 0120-giac-3.js |
| lineRefs | 8105 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 8106 | 20 | — | 0120-giac-3.js |
| bareOfRefs | 8133 | 1 | — | 0120-giac-3.js |
| resolveRefs | 8155 | 1 | — | 0120-giac-3.js |
| asValue | 8158 | 1 | — | 0120-giac-3.js |
| refsPut | 8160 | 23 | — | 0120-giac-3.js |
| putAns | 8189 | 8 | — | 0120-giac-3.js |
| ansPutIn | 8200 | 1 | — | 0120-giac-3.js |
| isOwnName | 8211 | 1 | — | 0120-giac-3.js |
| ansApart | 8212 | 1 | — | 0120-giac-3.js |
| ansFixed | 8213 | 12 | — | 0120-giac-3.js |
| ansNot | 8225 | 4 | — | 0120-giac-3.js |
| expandHistRefs | 8239 | 1 | — | 0120-giac-3.js |
| hasConstant | 8272 | 4 | — | 0120-giac-3.js |
| rowValue | 8277 | 9 | — | 0120-giac-3.js |
| insertText | 8290 | 1 | — | 0120-giac-3.js |
| wrapValue | 8291 | 1 | — | 0120-giac-3.js |
| shownRoundNote | 8294 | 7 | — | 0120-giac-3.js |
| roundHowText | 8302 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 8308 | 1 | — | 0120-giac-3.js |
| approxDecimal | 8314 | 1 | — | 0120-giac-3.js |
| sureZeros | 8319 | 5 | — | 0120-giac-3.js |
| farFrom | 8325 | 8 | — | 0120-giac-3.js |
| halfUlp | 8334 | 1 | — | 0120-giac-3.js |
| keptValue | 8342 | 10 | — | 0120-giac-3.js |
| applyUnc | 8354 | 1 | — | 0120-giac-3.js |
| settlePM | 8359 | 1 | — | 0120-giac-3.js |
| settleUnc | 8364 | 23 | — | 0120-giac-3.js |
| pmRight | 8404 | 1 | — | 0120-giac-3.js |
| lossKind | 8405 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 8420 | 1 | — | 0120-giac-3.js |
| lossFound | 8424 | 18 | — | 0120-giac-3.js |
| settleLoss | 8444 | 35 | — | 0120-giac-3.js |
| lossPreview | 8481 | 6 | — | 0120-giac-3.js |
| decParts | 8489 | 1 | — | 0120-giac-3.js |
| sigDigits | 8491 | 1 | — | 0120-giac-3.js |
| roundSig | 8493 | 1 | — | 0120-giac-3.js |
| decAgree | 8495 | 1 | — | 0120-giac-3.js |
| curPrecision | 8497 | 1 | — | 0120-giac-3.js |
| ansPrecision | 8501 | 1 | — | 0120-giac-3.js |
| ansBack | 8517 | 10 | ansLater | 0120-giac-3.js |
| isSure | 8535 | 1 | — | 0120-giac-3.js |
| bigGet | 8541 | 1 | — | 0120-giac-3.js |
| forgetWorked | 8544 | 1 | — | 0120-giac-3.js |
| bigTried | 8545 | 1 | — | 0120-giac-3.js |
| hpGet | 8546 | 1 | — | 0120-giac-3.js |
| selUnc | 8550 | 5 | — | 0120-giac-3.js |
| lineUsable | 8556 | 1 | — | 0120-giac-3.js |
| refApprox | 8558 | 7 | — | 0120-giac-3.js |
| refineRefs | 8569 | 36 | — | 0120-giac-3.js |
| askExact | 8615 | 8 | — | 0120-giac-3.js |
| askValue | 8623 | 14 | — | 0120-giac-3.js |
| sameAsShown | 8639 | 23 | — | 0120-giac-3.js |
| knowSure | 8664 | 26 | — | 0120-giac-3.js |
| sureRefs | 8691 | 6 | — | 0120-giac-3.js |
| lineAgain | 8702 | 1 | — | 0120-giac-3.js |
| ungrouped | 8703 | 1 | — | 0120-giac-3.js |
| bigExact | 8704 | 28 | — | 0120-giac-3.js |
| endsWithValue | 8745 | 11 | — | 0120-giac-3.js |
| startsWithValue | 8757 | 6 | — | 0120-giac-3.js |
| isFunctionName | 8763 | 4 | — | 0120-giac-3.js |
| insertResult | 8768 | 37 | tapRef | 0120-giac-3.js |
| addTapMark | 8807 | 9 | — | 0120-giac-3.js |
| dropTapMark | 8816 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 8818 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 8824 | 1 | — | 0120-giac-3.js |
| paintTapMark | 8825 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 8833 | 1 | — | 0120-giac-3.js |
| renderHistory | 8841 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 8880 | 4 | — | 0120-giac-3.js |
| drawOlder | 8884 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 8899 | 1 | — | 0120-giac-3.js |
| prettyExpr | 8903 | 12 | — | 0120-giac-3.js |
| historyItem | 8916 | 61 | — | 0120-giac-3.js |
| fitResultBox | 8979 | 21 | — | 0120-giac-3.js |
| fitMatrices | 9005 | 16 | — | 0120-giac-3.js |
| oneItems | 9028 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 9029 | 1 | — | 0120-giac-3.js |
| oneLineMay | 9030 | 11 | — | 0120-giac-3.js |
| oneLines | 9041 | 14 | — | 0120-giac-3.js |
| edgeFade | 9057 | 6 | — | 0120-giac-3.js |
| fadeSel | 9067 | 1 | — | 0120-giac-3.js |
| fadesIn | 9068 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 9081 | 9 | — | 0120-giac-3.js |
| bindLongPress | 9093 | 27 | — | 0120-giac-3.js |
| placeNumbers | 9124 | 46 | numQ | 0120-giac-3.js |
| lineFsMax | 9176 | 1 | — | 0120-giac-3.js |
| lineFsApply | 9177 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 9185 | 34 | sheetResolve | 0120-giac-3.js |
| menuName | 9220 | 1 | — | 0120-giac-3.js |
| historyMenu | 9221 | 93 | — | 0120-giac-3.js |
| functionOfX | 9317 | 8 | — | 0120-giac-3.js |
| outerParens | 9326 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 9345 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 9404 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 9414 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 9424 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 9437 | 5 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 9442 | 11 | — | 0130-next-steps-and-details-1.js |
| formSays | 9454 | 1 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 9456 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 9469 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 9472 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 9492 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 9498 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 9499 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 9506 | 26 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 9536 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 9537 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 9541 | 18 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 9559 | 109 | — | 0130-next-steps-and-details-1.js |
| detailRows | 9677 | 41 | — | 0130-next-steps-and-details-1.js |
| openWhole | 9725 | 191 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 9916 | 61 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 9978 | 34 | — | 0130-next-steps-and-details-1.js |
| unitRows | 10013 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 10034 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 11148 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 11162 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 11165 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 11171 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 11172 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 11189 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 11193 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 11194 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 11206 | 8 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 11216 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 11278 | 38 | — | 0140-next-steps-and-details-2.js |
| openSteps | 11318 | 132 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 11451 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 11493 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 11500 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 11501 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 11513 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 11514 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 11515 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 11516 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 11522 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 11548 | 1 | — | 0150-a-line-of-the.js |
| toolLinePassed | 11562 | 7 | — | 0150-a-line-of-the.js |
| addToolLine | 11569 | 16 | histPinned | 0150-a-line-of-the.js |
| syncLiveRow | 11585 | 62 | — | 0150-a-line-of-the.js |
| liveCell | 11654 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 11696 | 7 | — | 0150-a-line-of-the.js |
| caretX | 11705 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 11714 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 11723 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 11733 | 14 | — | 0150-a-line-of-the.js |
| caretKept | 11749 | 7 | — | 0150-a-line-of-the.js |
| caretDown | 11757 | 5 | — | 0150-a-line-of-the.js |
| revealCaret | 11763 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 11779 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 11784 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 11796 | 1 | — | 0150-a-line-of-the.js |
| escRe | 11797 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 11799 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 11802 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 11808 | 9 | — | 0150-a-line-of-the.js |
| mayHide | 11821 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 11822 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 11824 | 6 | — | 0150-a-line-of-the.js |
| noAnsYet | 11831 | 4 | — | 0150-a-line-of-the.js |
| ansGone | 11852 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 11863 | 1 | — | 0150-a-line-of-the.js |
| editRefs | 11868 | 17 | — | 0150-a-line-of-the.js |
| ownAns | 11889 | 9 | — | 0150-a-line-of-the.js |
| heldFor | 11899 | 6 | — | 0150-a-line-of-the.js |
| memValue | 11909 | 6 | — | 0150-a-line-of-the.js |
| memPut | 11916 | 1 | — | 0150-a-line-of-the.js |
| snapEntry | 11924 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 11925 | 1 | — | 0150-a-line-of-the.js |
| usedBelow | 11974 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 11978 | 10 | — | 0150-a-line-of-the.js |
| recalcNamed | 11988 | 44 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 12037 | 14 | — | 0150-a-line-of-the.js |
| defAbove | 12055 | 1 | — | 0150-a-line-of-the.js |
| usedNames | 12056 | 1 | — | 0150-a-line-of-the.js |
| namesOf | 12057 | 1 | — | 0150-a-line-of-the.js |
| isFunction | 12058 | 1 | — | 0150-a-line-of-the.js |
| usedInDef | 12061 | 4 | — | 0150-a-line-of-the.js |
| namesAt | 12066 | 6 | — | 0150-a-line-of-the.js |
| namesPast | 12073 | 1 | — | 0150-a-line-of-the.js |
| giveLine | 12076 | 13 | — | 0150-a-line-of-the.js |
| giveNames | 12089 | 1 | — | 0150-a-line-of-the.js |
| namesBack | 12091 | 7 | — | 0150-a-line-of-the.js |
| editDependents | 12102 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 12110 | 25 | — | 0150-a-line-of-the.js |
| isAnsNow | 12138 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 12140 | 14 | — | 0150-a-line-of-the.js |
| redrawEntries | 12154 | 12 | — | 0150-a-line-of-the.js |
| revealHistLine | 12170 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 12204 | 11 | — | 0150-a-line-of-the.js |
| madeOf | 12218 | 6 | — | 0150-a-line-of-the.js |
| oneNumber | 12225 | 1 | — | 0150-a-line-of-the.js |
| readingNote | 12226 | 7 | — | 0150-a-line-of-the.js |
| heldHistEdit | 12238 | 5 | — | 0150-a-line-of-the.js |
| applyHistEdit | 12243 | 161 | histEdit | 0150-a-line-of-the.js |
| tapButton | 12405 | 6 | — | 0150-a-line-of-the.js |
| sheet | 12415 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 12433 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 12442 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 12463 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 12469 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 12490 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 12496 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 12506 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 12521 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 12553 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 12558 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 12597 | 15 | undoText | 0150-a-line-of-the.js |
| sheetName | 12627 | 4 | — | 0150-a-line-of-the.js |
| layers | 12631 | 17 | — | 0150-a-line-of-the.js |
| panel | 12650 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 12695 | 72 | — | 0150-a-line-of-the.js |
| fitTitle | 12770 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 12778 | 13 | — | 0150-a-line-of-the.js |
| recalcWithDigits | 12795 | 50 | — | 0150-a-line-of-the.js |
| openRates | 12846 | 27 | ratesTime | 0150-a-line-of-the.js |
| promptSheet | 12876 | 20 | sheetResolve | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 12903 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 12908 | 14 | — | 0160-examples.js |
| runStarter | 12922 | 6 | nextOpts | 0160-examples.js |
| inRadians | 12932 | 1 | — | 0160-examples.js |
| useExample | 13074 | 4 | — | 0160-examples.js |
| openExamples | 13078 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 13114 | 8 | — | 0170-catalogs.js |
| readCatalog | 13129 | 33 | — | 0170-catalogs.js |
| addPrefixed | 13184 | 8 | — | 0170-catalogs.js |
| addCurrencies | 13192 | 7 | — | 0170-catalogs.js |
| catName | 13240 | 1 | — | 0170-catalogs.js |
| openCatalog | 13402 | 68 | — | 0170-catalogs.js |
| localName | 13475 | 8 | — | 0170-catalogs.js |
| catalogRow | 13483 | 39 | — | 0170-catalogs.js |
| syntaxArgs | 13523 | 6 | — | 0170-catalogs.js |
| argSep | 13531 | 1 | — | 0170-catalogs.js |
| syntaxText | 13532 | 9 | — | 0170-catalogs.js |
| functionTemplate | 13543 | 4 | — | 0170-catalogs.js |
| useItem | 13547 | 5 | — | 0170-catalogs.js |
| unitText | 13590 | 5 | — | 0170-catalogs.js |
| loadSugData | 13595 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 13602 | 26 | sugData | 0170-catalogs.js |
| sugContext | 13630 | 16 | — | 0170-catalogs.js |
| lookupUnit | 13646 | 15 | — | 0170-catalogs.js |
| unitsIn | 13663 | 14 | — | 0170-catalogs.js |
| unitNote | 13677 | 1 | — | 0170-catalogs.js |
| conversionChips | 13715 | 13 | — | 0170-catalogs.js |
| nameChips | 13730 | 40 | — | 0170-catalogs.js |
| unitCategory | 13771 | 4 | — | 0170-catalogs.js |
| showSuggest | 13775 | 11 | — | 0170-catalogs.js |
| applySuggest | 13787 | 22 | — | 0170-catalogs.js |
| ARG_WORDS | 13814 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 13856 | 62 | — | 0170-catalogs.js |
| argContext | 13924 | 18 | — | 0170-catalogs.js |
| updateArgHint | 13942 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 13979 | 16 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 14011 | 1 | — | 0180-plot.js |
| topParts | 14013 | 12 | — | 0180-plot.js |
| topEquals | 14026 | 9 | — | 0180-plot.js |
| polarText | 14036 | 1 | — | 0180-plot.js |
| lineItems | 14038 | 28 | — | 0180-plot.js |
| equal2dKey | 14070 | 1 | — | 0180-plot.js |
| equal2dFor | 14071 | 9 | — | 0180-plot.js |
| plotItems | 14080 | 7 | — | 0180-plot.js |
| itemDefines | 14090 | 1 | — | 0180-plot.js |
| boxKind | 14105 | 1 | — | 0180-plot.js |
| tRange | 14107 | 1 | — | 0180-plot.js |
| sampleCurve | 14109 | 28 | — | 0180-plot.js |
| marchCells | 14139 | 48 | — | 0180-plot.js |
| gridAxis | 14187 | 1 | — | 0180-plot.js |
| computeImplicit | 14189 | 50 | — | 0180-plot.js |
| implicitWindow | 14240 | 8 | — | 0180-plot.js |
| shownExpr | 14251 | 1 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 14263 | 1 | — | 0190-sliders.js |
| fkLetters | 14266 | 4 | — | 0190-sliders.js |
| sliderLetters | 14270 | 10 | — | 0190-sliders.js |
| withSliders | 14281 | 4 | — | 0190-sliders.js |
| sliderOf | 14288 | 9 | — | 0190-sliders.js |
| sliderSet | 14297 | 5 | — | 0190-sliders.js |
| sliderValues | 14302 | 5 | — | 0190-sliders.js |
| sliderShown | 14307 | 1 | — | 0190-sliders.js |
| sliderBox | 14310 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 14438 | 22 | — | 0190-sliders.js |
| sliderGif | 14462 | 39 | — | 0190-sliders.js |
| frameWithBand | 14502 | 12 | — | 0190-sliders.js |
| closedCurve | 14516 | 6 | — | 0190-sliders.js |
| selfCrossings | 14528 | 35 | — | 0190-sliders.js |
| crossesItself | 14563 | 40 | — | 0190-sliders.js |
| polarCover | 14612 | 42 | — | 0190-sliders.js |
| overlapShare | 14654 | 38 | — | 0190-sliders.js |
| polarAreaParts | 14694 | 31 | — | 0190-sliders.js |
| curvesBoxOf | 14725 | 1 | — | 0190-sliders.js |
| curveValue | 14726 | 21 | — | 0190-sliders.js |
| curveToolsChanged | 14747 | 23 | — | 0190-sliders.js |
| computeCurves | 14770 | 12 | — | 0190-sliders.js |
| curvesBox | 14783 | 8 | — | 0190-sliders.js |
| drawCurves | 14791 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 14811 | 10 | — | 0190-sliders.js |
| openPlot | 14821 | 213 | — | 0190-sliders.js |
| openPlotWith | 15042 | 30 | — | 0190-sliders.js |
| askEngine | 15077 | 4 | — | 0190-sliders.js |
| askNumber | 15086 | 4 | — | 0190-sliders.js |
| askText | 15092 | 1 | — | 0190-sliders.js |
| withoutC | 15096 | 8 | — | 0190-sliders.js |
| applyPending | 15105 | 45 | — | 0190-sliders.js |
| compute | 15150 | 98 | — | 0190-sliders.js |
| autoView | 15248 | 50 | — | 0190-sliders.js |
| ctlRoom | 15299 | 4 | — | 0190-sliders.js |
| withoutRoom | 15304 | 5 | — | 0190-sliders.js |
| gifRoom | 15310 | 5 | — | 0190-sliders.js |
| niceStep | 15315 | 6 | — | 0190-sliders.js |
| fmt | 15322 | 7 | — | 0190-sliders.js |
| gridValues | 15331 | 8 | — | 0190-sliders.js |
| viewOk | 15340 | 4 | — | 0190-sliders.js |
| draw | 15344 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 15455 | 27 | — | 0190-sliders.js |
| shortValue | 15484 | 10 | — | 0190-sliders.js |
| zoom | 15494 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 15525 | 134 | — | 0190-sliders.js |
| showPoint | 15659 | 22 | — | 0190-sliders.js |
| setItems | 15682 | 29 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 15714 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 15762 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 15763 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 15768 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 15784 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 15788 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 15789 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 15804 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 15833 | 10 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 15847 | 21 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 15872 | 52 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 15934 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 15939 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 15940 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 15942 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 15946 | 10 | — | 0210-integrals-for-lengths-areas.js |
| arcText | 15958 | 13 | — | 0210-integrals-for-lengths-areas.js |
| symText | 15972 | 5 | — | 0210-integrals-for-lengths-areas.js |
| surfaceText | 15978 | 4 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 15987 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 16013 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 16031 | 22 | — | 0210-integrals-for-lengths-areas.js |
| halved | 16055 | 10 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 16067 | 8 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 16076 | 1 | — | 0210-integrals-for-lengths-areas.js |
| nothing | 16079 | 1 | — | 0210-integrals-for-lengths-areas.js |
| trusted | 16081 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 16089 | 14 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 16109 | 22 | — | 0210-integrals-for-lengths-areas.js |
| simpsonTurn | 16132 | 8 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 16140 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 16142 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 16156 | 26 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 16182 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 16184 | 5 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 16190 | 15 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 16205 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 16213 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 16215 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 16235 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 16258 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 16264 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 16271 | 19 | — | 0220-only-where-the-functions.js |
| realIntervals | 16293 | 30 | — | 0220-only-where-the-functions.js |
| fineSamples | 16324 | 4 | — | 0220-only-where-the-functions.js |
| endSamples | 16330 | 6 | — | 0220-only-where-the-functions.js |
| breakIn | 16340 | 31 | — | 0220-only-where-the-functions.js |
| breaksOf | 16372 | 19 | — | 0220-only-where-the-functions.js |
| valuesAt | 16392 | 1 | — | 0220-only-where-the-functions.js |
| smoothAt | 16394 | 9 | — | 0220-only-where-the-functions.js |
| cornerIn | 16404 | 16 | — | 0220-only-where-the-functions.js |
| topIn | 16422 | 7 | — | 0220-only-where-the-functions.js |
| partsAt | 16430 | 5 | — | 0220-only-where-the-functions.js |
| zerosTouched | 16437 | 14 | — | 0220-only-where-the-functions.js |
| intersectParts | 16454 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 16466 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 16479 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 16481 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 16486 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 16492 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 16493 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 16495 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 16496 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 16503 | 8 | — | 0220-only-where-the-functions.js |
| curveRange | 16513 | 6 | — | 0220-only-where-the-functions.js |
| curveOwn | 16521 | 51 | — | 0220-only-where-the-functions.js |
| cuspsOf | 16573 | 19 | — | 0220-only-where-the-functions.js |
| arcByValues | 16594 | 4 | — | 0220-only-where-the-functions.js |
| roughly | 16599 | 7 | — | 0220-only-where-the-functions.js |
| integralInPieces | 16607 | 12 | — | 0220-only-where-the-functions.js |
| curveLength | 16622 | 29 | — | 0220-only-where-the-functions.js |
| computeLength | 16654 | 63 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 16723 | 65 | — | 0230-area.js |
| syncAreaBox | 16789 | 8 | — | 0230-area.js |
| setAreaOpen | 16799 | 11 | — | 0230-area.js |
| revToggled | 16812 | 11 | — | 0230-area.js |
| revFailed | 16831 | 6 | — | 0230-area.js |
| revLit | 16837 | 1 | — | 0230-area.js |
| revTo3d | 16838 | 25 | — | 0230-area.js |
| revHint | 16865 | 13 | — | 0230-area.js |
| revReady | 16880 | 7 | — | 0230-area.js |
| buildShapes | 16891 | 27 | — | 0230-area.js |
| buildShapes2d | 16918 | 1 | — | 0230-area.js |
| drawShape2d | 16921 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 16933 | 23 | — | 0230-area.js |
| areaG | 16956 | 1 | — | 0230-area.js |
| areaTyped | 16960 | 1 | — | 0230-area.js |
| areaPairChanged | 16961 | 69 | — | 0230-area.js |
| areaEdgeMoved | 17033 | 16 | — | 0230-area.js |
| findCrossings | 17053 | 44 | — | 0230-area.js |
| crossingsOver | 17100 | 12 | — | 0230-area.js |
| short | 17113 | 1 | — | 0230-area.js |
| splitRoots | 17115 | 8 | — | 0230-area.js |
| computeArea | 17126 | 12 | — | 0230-area.js |
| areaNotDrawn | 17139 | 10 | — | 0230-area.js |
| areaKey | 17150 | 4 | — | 0230-area.js |
| showAreaMode | 17154 | 7 | — | 0230-area.js |
| setAreaMode | 17161 | 11 | — | 0230-area.js |
| revealArea | 17173 | 9 | — | 0230-area.js |
| computeAreaOnly | 17183 | 95 | — | 0230-area.js |
| seriesY | 17280 | 11 | — | 0230-area.js |
| drawArea | 17291 | 88 | — | 0230-area.js |
| fmtK | 17380 | 5 | — | 0230-area.js |
| revState | 17386 | 4 | — | 0230-area.js |
| revUndoable | 17390 | 12 | — | 0230-area.js |
| revRestore | 17402 | 7 | — | 0230-area.js |
| revOpen | 17410 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 17429 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 17430 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 17432 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 17437 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 17449 | 1 | — | 0240-solids-of-revolution.js |
| revInside | 17452 | 11 | — | 0240-solids-of-revolution.js |
| revSolve | 17465 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 17480 | 48 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 17529 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 17536 | 5 | — | 0240-solids-of-revolution.js |
| poleEndless | 17543 | 8 | — | 0240-solids-of-revolution.js |
| revIntegral | 17554 | 21 | — | 0240-solids-of-revolution.js |
| areaByPieces | 17577 | 20 | — | 0240-solids-of-revolution.js |
| areaAgrees | 17598 | 12 | — | 0240-solids-of-revolution.js |
| revConst | 17612 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 17622 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 17626 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 17681 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 17683 | 145 | — | 0240-solids-of-revolution.js |
| revSymmetric | 17829 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 17856 | 88 | — | 0240-solids-of-revolution.js |
| buildRevolution | 17947 | 143 | — | 0240-solids-of-revolution.js |
| revPappus | 18093 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 18125 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 18138 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 18154 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 18155 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 18157 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 18169 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 18182 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 18189 | 4 | — | 0240-solids-of-revolution.js |
| radText | 18193 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 18204 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 18410 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 18427 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 18593 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 18611 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 18614 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 18638 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 18658 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 18665 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 18690 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 18703 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 18769 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 18882 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 18917 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 18930 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 18960 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 18982 | 1 | — | 0260-volume.js |
| shapeTo3d | 18984 | 7 | — | 0260-volume.js |
| buildVolume3d | 18991 | 146 | — | 0260-volume.js |
| volumeAuto | 19139 | 10 | — | 0260-volume.js |
| volumeAndSurface | 19151 | 7 | — | 0260-volume.js |
| drawSphere | 19160 | 26 | — | 0260-volume.js |
| clearVolume | 19187 | 8 | — | 0260-volume.js |
| setVolumeShade | 19197 | 15 | — | 0260-volume.js |
| solidNow | 19220 | 7 | — | 0260-volume.js |
| showSolidValues | 19227 | 17 | — | 0260-volume.js |
| solidRefresh | 19245 | 4 | — | 0260-volume.js |
| closeVolumeBox | 19250 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 19257 | 30 | — | 0260-volume.js |
| volumeSetup | 19288 | 10 | — | 0260-volume.js |
| realRegion | 19308 | 10 | — | 0260-volume.js |
| findRealRegion | 19318 | 58 | — | 0260-volume.js |
| signChanges | 19377 | 9 | — | 0260-volume.js |
| polar | 19386 | 1 | — | 0260-volume.js |
| regionExpr | 19389 | 6 | — | 0260-volume.js |
| regionNumeric | 19397 | 10 | — | 0260-volume.js |
| regionDigits | 19408 | 1 | — | 0260-volume.js |
| regionExact | 19414 | 1 | — | 0260-volume.js |
| regionIntegral | 19417 | 8 | — | 0260-volume.js |
| aboutValue | 19426 | 1 | — | 0260-volume.js |
| computeVolume | 19429 | 32 | — | 0260-volume.js |
| encOffer | 19464 | 9 | — | 0260-volume.js |
| computeSurface | 19475 | 71 | — | 0260-volume.js |
| encD | 19569 | 1 | — | 0260-volume.js |
| encGrid | 19571 | 5 | — | 0260-volume.js |
| encParts | 19577 | 22 | — | 0260-volume.js |
| encEdge | 19601 | 14 | — | 0260-volume.js |
| nearSimples | 19616 | 12 | — | 0260-volume.js |
| nearSimple | 19628 | 1 | — | 0260-volume.js |
| shiftSq | 19630 | 1 | — | 0260-volume.js |
| encValues | 19632 | 1 | — | 0260-volume.js |
| encRound | 19634 | 39 | — | 0260-volume.js |
| encRect | 19675 | 33 | — | 0260-volume.js |
| encSum | 19710 | 28 | — | 0260-volume.js |
| encNumeric | 19740 | 6 | — | 0260-volume.js |
| encText | 19747 | 12 | — | 0260-volume.js |
| encExpr | 19761 | 13 | — | 0260-volume.js |
| encIntegral | 19776 | 20 | — | 0260-volume.js |
| encRegion | 19799 | 34 | — | 0260-volume.js |
| computeEnclosed | 19834 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 19924 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 19925 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 19938 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 19950 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 19971 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 19973 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 20073 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 20146 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 20163 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 20163 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 20165 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 20173 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 20188 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 20196 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 20202 | 33 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 20237 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 20247 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 20259 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 20343 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 20349 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 20358 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 20437 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 20439 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 20448 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 20473 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 20504 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 20570 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 20590 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 20603 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 20614 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 20615 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 20621 | 1 | — | 0280-samples-for-the-graphs.js |
| lifeNum | 20679 | 1 | — | 0280-samples-for-the-graphs.js |
| bigCash | 20680 | 1 | — | 0280-samples-for-the-graphs.js |
| smallCash | 20680 | 1 | — | 0280-samples-for-the-graphs.js |
| saved | 20681 | 1 | — | 0280-samples-for-the-graphs.js |
| monthly | 20682 | 1 | — | 0280-samples-for-the-graphs.js |
| braked | 20683 | 1 | — | 0280-samples-for-the-graphs.js |
| dayHours | 20684 | 1 | — | 0280-samples-for-the-graphs.js |
| graphCards | 20721 | 13 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 20735 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 20736 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 20742 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 20766 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 20775 | 22 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 20810 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 20817 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 20820 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 20827 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 20845 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 20852 | 18 | — | 0290-3d-plot-1.js |
| keptLines | 20880 | 6 | — | 0290-3d-plot-1.js |
| hexRgb | 20886 | 1 | — | 0290-3d-plot-1.js |
| build3d | 20887 | 189 | — | 0290-3d-plot-1.js |
| zRange3d | 21077 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 21090 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 21140 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 21148 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 21164 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 21198 | 16 | — | 0290-3d-plot-1.js |
| realHost | 21216 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 21217 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 21224 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 21230 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 21242 | 5 | — | 0290-3d-plot-1.js |
| openReal | 21247 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 21262 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 21281 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 21302 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 21352 | 10 | — | 0290-3d-plot-1.js |
| labText | 21363 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 21366 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 21367 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 21378 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 21393 | 4 | — | 0290-3d-plot-1.js |
| startFill | 21398 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 21417 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 21432 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 21461 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 21463 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 21465 | 1 | — | 0290-3d-plot-1.js |
| digits | 21467 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 21477 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 21481 | 5 | — | 0290-3d-plot-1.js |
| digRound | 21488 | 29 | — | 0290-3d-plot-1.js |
| digText | 21518 | 8 | — | 0290-3d-plot-1.js |
| digPic | 21527 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 21529 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 21531 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 21535 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 21547 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 21627 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 21636 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 21652 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 21659 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 21832 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 21859 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 21888 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 21909 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 21921 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 21934 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 21947 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 22005 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 22008 | 12 | — | 0290-3d-plot-1.js |
| specRims | 22037 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 22115 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 22146 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 22187 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 22232 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 22239 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 22245 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 22254 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 22259 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 22265 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 22266 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 22267 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 22271 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 22272 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 22273 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 22281 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 22333 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 22357 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 22414 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 22444 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 22477 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 22501 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 22508 | 58 | — | 0300-3d-plot-2.js |
| smoothStep | 22567 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 22574 | 177 | — | 0300-3d-plot-2.js |
| matLook | 22785 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 22804 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 22847 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 22850 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 22851 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 22853 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 22857 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 22863 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 22978 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 23027 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 23047 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 23182 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 23195 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 23252 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 23373 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 23538 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 23581 | 196 | EXPT | 0310-3d-plot-3.js |
| startGrow | 23782 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 23803 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 23805 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 23816 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 23835 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 23866 | 1 | — | 0310-3d-plot-3.js |
| pp | 23868 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 23871 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 23878 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 23888 | 5 | — | 0310-3d-plot-3.js |
| earClip | 23895 | 32 | — | 0310-3d-plot-3.js |
| revolve | 23933 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 23973 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 23981 | 5 | — | 0310-3d-plot-3.js |
| extrude | 23988 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 24018 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 24020 | 5 | — | 0310-3d-plot-3.js |
| headPts | 24027 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 24044 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 24058 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 24133 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 24248 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 24318 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 24347 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 24400 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 24425 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 24484 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 24496 | 251 | — | 0310-3d-plot-3.js |
| modelData | 24748 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 24752 | 786 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 25539 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 25552 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 25573 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 25604 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 25824 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 25825 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 25827 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 25836 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 25837 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 25839 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 25842 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 25843 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 25849 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 25860 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 25861 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 25874 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 25907 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 25921 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 25941 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 25964 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 25988 | 17 | — | 0330-shapes-area-length-volume.js |
| carlsonG | 26008 | 16 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 26025 | 4 | — | 0330-shapes-area-length-volume.js |
| geoNumber | 26030 | 4 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 26036 | 12 | — | 0330-shapes-area-length-volume.js |
| ellipsePerimeterNum | 26050 | 1 | — | 0330-shapes-area-length-volume.js |
| thinEllipse | 26051 | 10 | — | 0330-shapes-area-length-volume.js |
| tankTop | 26068 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 26094 | 11 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 26108 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 26132 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 26145 | 24 | — | 0330-shapes-area-length-volume.js |
| openShapes | 26172 | 533 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 26715 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 26721 | 1 | — | 0340-solid-from-a-profile.js |
| pfRises | 26725 | 1 | — | 0340-solid-from-a-profile.js |
| pfDec | 26726 | 1 | — | 0340-solid-from-a-profile.js |
| pfFrom | 26727 | 5 | — | 0340-solid-from-a-profile.js |
| pfPoints | 26733 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 26752 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 26810 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 26814 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 26820 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 26828 | 13 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 26841 | 202 | — | 0340-solid-from-a-profile.js |
| openStlSheet | 27046 | 50 | sheetResolve | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 27103 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 27106 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 27109 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 27110 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 27111 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 27137 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 27144 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 27156 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 27165 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 27185 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 27208 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 27214 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 27218 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 27237 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 27275 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 27319 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 27353 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 27355 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 27356 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 27362 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 27364 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 27376 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 27389 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 27401 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 27412 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 27431 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 27444 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 27466 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 27473 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 27485 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 27490 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 27535 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 27563 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 27578 | 35 | — | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 27626 | 247 | — | 0370-volume-from-measured-values.js |
| showSphere | 27874 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 27899 | 14 | — | 0380-user-definitions.js |
| noteNames | 27914 | 10 | — | 0380-user-definitions.js |
| saveDefinition | 27933 | 8 | — | 0380-user-definitions.js |
| noArgument | 27942 | 1 | — | 0380-user-definitions.js |
| savedForm | 27944 | 5 | — | 0380-user-definitions.js |
| defineAgain | 27949 | 30 | — | 0380-user-definitions.js |
| renameDef | 27983 | 9 | — | 0380-user-definitions.js |
| keepSaved | 27994 | 5 | — | 0380-user-definitions.js |
| defsNow | 28032 | 4 | — | 0380-user-definitions.js |
| definitionBack | 28038 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 28054 | 1 | — | 0380-user-definitions.js |
| openDefs | 28055 | 154 | — | 0380-user-definitions.js |
| updateVarsBtn | 28210 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 28218 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 28237 | 9 | — | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 28265 | 1 | — | 0400-history-search-selection.js |
| foundLines | 28275 | 1 | — | 0400-history-search-selection.js |
| selectFound | 28276 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 28285 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 28296 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 28306 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 28350 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 28371 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 28383 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 28396 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 28409 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 28410 | 28 | — | 0400-history-search-selection.js |
| selKey | 28443 | 1 | — | 0400-history-search-selection.js |
| selJudge | 28444 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 28468 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 28493 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 28501 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 28530 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 28538 | 12 | — | 0400-history-search-selection.js |
| selMore | 28550 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 28623 | 5 | — | 0400-history-search-selection.js |
| copySelected | 28628 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 28640 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 28641 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 28657 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 28666 | 24 | — | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 28696 | 12 | — | 0410-memory-keys.js |
| memDecimal | 28710 | 7 | — | 0410-memory-keys.js |
| showMemory | 28717 | 10 | — | 0410-memory-keys.js |
| memOp | 28733 | 18 | memory | 0410-memory-keys.js |
| unitNow | 28752 | 1 | — | 0410-memory-keys.js |
| memRecall | 28761 | 3 | — | 0410-memory-keys.js |
| memAdd | 28766 | 28 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS_231 | 28836 | 14 | — | 0420-what-is-new.js |
| NEWS_23 | 28850 | 17 | — | 0420-what-is-new.js |
| NEWS_221 | 28867 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 28872 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 28889 | 9 | — | 0420-what-is-new.js |
| newsOlder | 28899 | 5 | — | 0420-what-is-new.js |
| CARDS | 28906 | 7 | — | 0420-what-is-new.js |
| tryTextbook | 28914 | 5 | — | 0420-what-is-new.js |
| closeNews | 28921 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 28922 | 29 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 28966 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 28989 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 28990 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 28993 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 29004 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 29006 | 4 | — | 0430-display-digits-per-screen.js |
| deviceRegion | 29034 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 29040 | 7 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 29048 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 29053 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 29062 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 29112 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 29114 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 29130 | 6 | — | 0430-display-digits-per-screen.js |
| ruleDigits | 29140 | 7 | — | 0430-display-digits-per-screen.js |
| digitsMark | 29150 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| leastWhy | 29158 | 1 | — | 0430-display-digits-per-screen.js |
| fmtDigits | 29160 | 13 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 29181 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 29203 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 29221 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 29230 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 29247 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 29250 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 29256 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 29265 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 29275 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 29286 | 22 | — | 0430-display-digits-per-screen.js |
| roundedResult | 29311 | 4 | — | 0430-display-digits-per-screen.js |
| roundedSigns | 29315 | 5 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 29322 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 29343 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 29344 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 29358 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 29364 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 29370 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 29385 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 29489 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 29496 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 29524 | 4 | — | 0440-everyday-calculations.js |
| readBox | 29530 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 29539 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 29546 | 4 | — | 0440-everyday-calculations.js |
| monthsOf | 29553 | 1 | — | 0440-everyday-calculations.js |
| decOf | 29559 | 3 | — | 0440-everyday-calculations.js |
| decShown | 29564 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 29569 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 29570 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 29571 | 7 | — | 0440-everyday-calculations.js |
| numBox | 29580 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 29585 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 29596 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 29603 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 29627 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 29630 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 29647 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 29678 | 1 | — | 0440-everyday-calculations.js |
| taxRates | 29688 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 29693 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 29696 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 29699 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 29703 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 29714 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 29733 | 220 | — | 0440-everyday-calculations.js |
| showTable | 29955 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 29972 | 1 | — | 0440-everyday-calculations.js |
| csvText | 29974 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 29982 | 3 | — | 0440-everyday-calculations.js |
| linesOfCsv | 29986 | 7 | — | 0440-everyday-calculations.js |
| csvKeys | 29993 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 30002 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 30009 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 30016 | 14 | — | 0440-everyday-calculations.js |
| ROUNDING | 30039 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 30040 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 30044 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 30056 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 30070 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 30132 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 30165 | 79 | — | 0440-everyday-calculations.js |
| splitExact | 30252 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 30265 | 32 | — | 0440-everyday-calculations.js |
| fxOf | 30302 | 1 | — | 0440-everyday-calculations.js |
| fxMul | 30304 | 1 | — | 0440-everyday-calculations.js |
| fxPow | 30306 | 1 | — | 0440-everyday-calculations.js |
| fxRoot12 | 30309 | 6 | — | 0440-everyday-calculations.js |
| bigMoney | 30316 | 1 | — | 0440-everyday-calculations.js |
| grown | 30319 | 1 | — | 0440-everyday-calculations.js |
| openLoanTool | 30321 | 76 | — | 0440-everyday-calculations.js |
| yearLabel | 30400 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 30402 | 33 | — | 0440-everyday-calculations.js |
| investLine | 30441 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 30448 | 1 | — | 0445-everyday-calculations-2.js |
| money | 30450 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 30451 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 30453 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 30453 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 30455 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 30457 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 30460 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 30464 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 30464 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 30466 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 30467 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 30468 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 30470 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 30472 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 30485 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 30489 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 30490 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 30494 | 57 | — | 0445-everyday-calculations-2.js |
| buyLine | 30553 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 30563 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 30573 | 92 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 30671 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 30745 | 47 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 30794 | 76 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 30871 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 30915 | 10 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 30925 | 56 | — | 0445-everyday-calculations-2.js |
| eraOf | 30985 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 30992 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 30994 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 31014 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 31015 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 31016 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 31018 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 31021 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 31022 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 31068 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 31083 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 31087 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 31093 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 31099 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| CONV_KINDS | 31146 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 31162 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 31164 | 5 | — | 0460-statistics-1.js |
| statNum | 31170 | 12 | — | 0460-statistics-1.js |
| statNumAll | 31185 | 5 | — | 0460-statistics-1.js |
| statVal | 31194 | 4 | — | 0460-statistics-1.js |
| statPlain | 31206 | 3 | — | 0460-statistics-1.js |
| statTextTo | 31217 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 31229 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 31241 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 31254 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 31261 | 4 | — | 0460-statistics-1.js |
| statMedian | 31271 | 1 | — | 0460-statistics-1.js |
| statSum | 31275 | 5 | — | 0460-statistics-1.js |
| statOne | 31281 | 17 | — | 0460-statistics-1.js |
| allSame | 31301 | 1 | — | 0460-statistics-1.js |
| statLine | 31304 | 17 | — | 0460-statistics-1.js |
| statR2 | 31323 | 10 | — | 0460-statistics-1.js |
| statModels | 31334 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 31451 | 5 | — | 0460-statistics-1.js |
| noteAmount | 31465 | 1 | — | 0460-statistics-1.js |
| notePut | 31466 | 1 | — | 0460-statistics-1.js |
| noteSum | 31467 | 1 | — | 0460-statistics-1.js |
| cellPut | 31470 | 1 | — | 0460-statistics-1.js |
| cellSum | 31471 | 1 | — | 0460-statistics-1.js |
| noteExpand | 31472 | 21 | — | 0460-statistics-1.js |
| slipKey | 31521 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 31523 | 155 | — | 0460-statistics-1.js |
| importDecode | 31695 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 31713 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 31734 | 7 | — | 0460-statistics-1.js |
| importParse | 31742 | 33 | — | 0460-statistics-1.js |
| importFailText | 31775 | 12 | — | 0460-statistics-1.js |
| messageSheet | 31789 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 31804 | 74 | statImport | 0460-statistics-1.js |
| openImportFile | 31880 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 31904 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 31910 | 2 | — | 0460-statistics-1.js |
| noteWord | 31914 | 1 | — | 0460-statistics-1.js |
| noteUses | 31916 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 31930 | 685 | statImport | 0460-statistics-1.js |
| statLgamma | 32620 | 9 | — | 0470-statistics-2.js |
| DISTS | 32630 | 7 | — | 0470-statistics-2.js |
| distCheck | 32639 | 7 | — | 0470-statistics-2.js |
| distPdf | 32647 | 14 | — | 0470-statistics-2.js |
| distMoments | 32682 | 7 | — | 0470-statistics-2.js |
| distRange | 32689 | 8 | — | 0470-statistics-2.js |
| distExpr | 32703 | 14 | — | 0470-statistics-2.js |
| chisqQuantile | 32718 | 12 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 32738 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 32781 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 32809 | 15 | — | 0470-statistics-2.js |
| niceTicks | 32825 | 8 | — | 0470-statistics-2.js |
| tickNum | 32833 | 1 | — | 0470-statistics-2.js |
| binStep | 32837 | 10 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 32848 | 1 | — | 0470-statistics-2.js |
| fitLocked | 32850 | 1 | — | 0470-statistics-2.js |
| statsNow | 32856 | 1 | — | 0470-statistics-2.js |
| statsWith | 32863 | 7 | — | 0470-statistics-2.js |
| statOneDec | 32875 | 20 | — | 0470-statistics-2.js |
| statSqrt | 32898 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 32912 | 750 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| fuelAsk | 33666 | 4 | — | 0470-statistics-2.js |
| fuelQuot | 33672 | 5 | — | 0470-statistics-2.js |
| unitKind | 33687 | 1 | — | 0470-statistics-2.js |
| convUnits | 33690 | 1 | — | 0470-statistics-2.js |
| unitShort | 33692 | 1 | — | 0470-statistics-2.js |
| unitName | 33694 | 1 | — | 0470-statistics-2.js |
| unitMeasures | 33696 | 1 | — | 0470-statistics-2.js |
| unitKindName | 33697 | 1 | — | 0470-statistics-2.js |
| unitGroup | 33699 | 1 | — | 0470-statistics-2.js |
| unitBeside | 33701 | 4 | — | 0470-statistics-2.js |
| plainText | 33711 | 1 | — | 0470-statistics-2.js |
| currencyPlaces | 33713 | 6 | — | 0470-statistics-2.js |
| currencySign | 33720 | 6 | — | 0470-statistics-2.js |
| unitFlag | 33727 | 1 | — | 0470-statistics-2.js |
| usualUnits | 33729 | 2 | — | 0470-statistics-2.js |
| lastUnits | 33732 | 1 | — | 0470-statistics-2.js |
| unitParts | 33734 | 12 | — | 0470-statistics-2.js |
| unitWords | 33747 | 1 | — | 0470-statistics-2.js |
| unitFind | 33749 | 21 | — | 0470-statistics-2.js |
| pickUnit | 33771 | 33 | — | 0470-statistics-2.js |
| openConverter | 33806 | 5 | — | 0470-statistics-2.js |
| convertPane | 33818 | 6 | — | 0470-statistics-2.js |
| buildConverter | 33825 | 258 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 34289 | 1 | — | 0480-tools-1.js |
| toolMatches | 34290 | 6 | — | 0480-tools-1.js |
| toolTexts | 34301 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 34314 | 1 | — | 0480-tools-1.js |
| loadIT0 | 34323 | 4 | — | 0480-tools-1.js |
| toolMoment | 34332 | 1 | — | 0480-tools-1.js |
| toolCopy | 34333 | 1 | — | 0480-tools-1.js |
| toolKeep | 34334 | 1 | — | 0480-tools-1.js |
| toolMemo | 34336 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 34337 | 1 | — | 0480-tools-1.js |
| itApi | 34338 | 8 | — | 0480-tools-1.js |
| loadCAD | 34347 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 34353 | 4 | — | 0480-tools-1.js |
| cadApi | 34357 | 12 | — | 0480-tools-1.js |
| openCAD | 34369 | 4 | — | 0480-tools-1.js |
| pickCad | 34375 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 34400 | 8 | — | 0480-tools-1.js |
| cadArrived | 34408 | 26 | — | 0480-tools-1.js |
| loadAR | 34435 | 1 | — | 0480-tools-1.js |
| loadAR0 | 34438 | 4 | — | 0480-tools-1.js |
| arApi | 34444 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 34451 | 3 | — | 0480-tools-1.js |
| loadTech | 34457 | 4 | — | 0480-tools-1.js |
| jsonOf | 34461 | 1 | — | 0480-tools-1.js |
| techApi | 34462 | 23 | — | 0480-tools-1.js |
| openTech | 34485 | 3 | — | 0480-tools-1.js |
| openToolLine | 34489 | 1 | — | 0480-tools-1.js |
| itKindOf | 34494 | 17 | — | 0480-tools-1.js |
| itWork | 34511 | 4 | — | 0480-tools-1.js |
| itPreview | 34516 | 8 | — | 0480-tools-1.js |
| itCommit | 34525 | 13 | — | 0480-tools-1.js |
| updateItBand | 34541 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 34557 | 3 | — | 0480-tools-1.js |
| useTool | 34560 | 11 | — | 0480-tools-1.js |
| toolRow | 34571 | 5 | — | 0480-tools-1.js |
| openTools | 34576 | 57 | — | 0480-tools-1.js |
| PH_CATS | 34642 | 2 | — | 0480-tools-1.js |
| PV | 34645 | 23 | — | 0480-tools-1.js |
| PHYS | 34670 | 146 | — | 0480-tools-1.js |
| sigDigits | 34817 | 8 | — | 0480-tools-1.js |
| sigRound | 34829 | 17 | — | 0480-tools-1.js |
| unitShow | 34847 | 1 | — | 0480-tools-1.js |
| supNum | 34848 | 1 | — | 0480-tools-1.js |
| unitDim | 34851 | 8 | — | 0480-tools-1.js |
| closedExpr | 34862 | 1 | — | 0480-tools-1.js |
| physValue | 34863 | 16 | — | 0480-tools-1.js |
| physParse | 34880 | 6 | — | 0480-tools-1.js |
| physAsk | 34899 | 1 | — | 0480-tools-1.js |
| physGate | 34901 | 21 | — | 0480-tools-1.js |
| physSolve | 34922 | 52 | — | 0480-tools-1.js |
| openPhysicsTool | 34974 | 189 | — | 0480-tools-1.js |
| PR_UNITS | 35171 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 35172 | 1 | — | 0480-tools-1.js |
| prRng | 35175 | 5 | — | 0480-tools-1.js |
| prGcd | 35180 | 1 | — | 0480-tools-1.js |
| prQ | 35181 | 1 | — | 0480-tools-1.js |
| prQtext | 35182 | 1 | — | 0480-tools-1.js |
| prPoly | 35185 | 9 | — | 0480-tools-1.js |
| prMake | 35195 | 75 | — | 0480-tools-1.js |
| prSteps | 35271 | 1 | — | 0480-tools-1.js |
| prAsk | 35272 | 6 | — | 0480-tools-1.js |
| prAnswer | 35279 | 8 | — | 0480-tools-1.js |
| prParts | 35288 | 7 | — | 0480-tools-1.js |
| prJudge | 35296 | 23 | — | 0480-tools-1.js |
| prHint | 35320 | 11 | — | 0480-tools-1.js |
| prRedo | 35331 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 35332 | 1 | — | 0480-tools-1.js |
| prRedoDel | 35333 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 35337 | 2 | — | 0480-tools-1.js |
| prIsIT | 35339 | 1 | — | 0480-tools-1.js |
| prSub | 35340 | 1 | — | 0480-tools-1.js |
| prGroup4 | 35341 | 1 | — | 0480-tools-1.js |
| prMakeIT | 35342 | 76 | — | 0480-tools-1.js |
| prAskIT | 35418 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 35444 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 35456 | 18 | — | 0480-tools-1.js |
| prHintIT | 35475 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 35503 | 32 | — | 0480-tools-1.js |
| itGoName | 35651 | 6 | — | 0490-tools-2.js |
| itGo | 35657 | 4 | — | 0490-tools-2.js |
| itIndexInto | 35662 | 23 | — | 0490-tools-2.js |
| openITIndex | 35685 | 12 | — | 0490-tools-2.js |
| prPrintPage | 35699 | 13 | — | 0490-tools-2.js |
| prPrint | 35712 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 35722 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 35832 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 35916 | 1 | — | 0490-tools-2.js |
| cardOf | 35925 | 1 | — | 0490-tools-2.js |
| levelName | 35926 | 1 | — | 0490-tools-2.js |
| openLearn | 35927 | 30 | — | 0490-tools-2.js |
| cardGraph | 35958 | 37 | — | 0490-tools-2.js |
| cardExample | 35999 | 18 | — | 0490-tools-2.js |
| cardSection | 36017 | 1 | — | 0490-tools-2.js |
| symLearned | 36034 | 1 | — | 0490-tools-2.js |
| symDictInto | 36035 | 25 | — | 0490-tools-2.js |
| symExample | 36064 | 7 | — | 0490-tools-2.js |
| symSlider | 36072 | 28 | — | 0490-tools-2.js |
| openSymCard | 36101 | 25 | — | 0490-tools-2.js |
| openSymPractice | 36128 | 33 | — | 0490-tools-2.js |
| openCard | 36162 | 34 | — | 0490-tools-2.js |
| autoArgs | 36197 | 1 | — | 0490-tools-2.js |
| openAutoCard | 36198 | 27 | — | 0490-tools-2.js |
| keyWhere | 36229 | 8 | — | 0490-tools-2.js |
| howShown | 36237 | 1 | — | 0490-tools-2.js |
| howGo | 36238 | 1 | — | 0490-tools-2.js |
| howRow | 36239 | 9 | — | 0490-tools-2.js |
| cardForLine | 36249 | 24 | — | 0490-tools-2.js |
| cardKeys | 36274 | 1 | — | 0490-tools-2.js |
| cardHow | 36279 | 7 | — | 0490-tools-2.js |
| lsE | 36287 | 1 | — | 0490-tools-2.js |
| lsS | 36288 | 1 | — | 0490-tools-2.js |
| ownText | 36290 | 1 | — | 0490-tools-2.js |
| lessonFill | 36301 | 10 | — | 0490-tools-2.js |
| prHow | 36313 | 1 | — | 0490-tools-2.js |
| unitSheet | 36316 | 10 | — | 0490-tools-2.js |
| newestLine | 36329 | 1 | — | 0490-tools-2.js |
| openToolId | 36330 | 1 | — | 0490-tools-2.js |
| open3dTry | 36331 | 7 | — | 0490-tools-2.js |
| needLine | 36338 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 36339 | 36 | — | 0490-tools-2.js |
| openAppCard | 36375 | 9 | — | 0490-tools-2.js |
| ownFormulas | 36394 | 4 | — | 0490-tools-2.js |
| openAreaTool | 36399 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 36407 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 36419 | 8 | — | 0500-lists.js |
| openLists | 36427 | 6 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 36451 | 2 | — | 0510-result-actions.js |
| copyActs | 36453 | 1 | — | 0510-result-actions.js |
| valueSheet | 36454 | 6 | — | 0510-result-actions.js |
| resultSheet | 36468 | 11 | — | 0510-result-actions.js |
| shownToEngine | 36481 | 7 | — | 0510-result-actions.js |
| keepResult | 36496 | 8 | — | 0510-result-actions.js |
| keepResultLine | 36506 | 51 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 36682 | 208 | S, lastSaved | 0520-settings.js |
| settingsChanged | 36890 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| chipNeeded | 36932 | 1 | — | 0520-settings.js |
| updateChips | 36933 | 12 | — | 0520-settings.js |
| fitBar | 36953 | 6 | — | 0520-settings.js |
| fitEntry | 36978 | 27 | — | 0520-settings.js |
| fieldInSight | 37007 | 6 | — | 0520-settings.js |
| setPrecisionNow | 37017 | 10 | — | 0520-settings.js |
| precisionOther | 37028 | 6 | — | 0520-settings.js |
| cycle | 37034 | 7 | — | 0520-settings.js |
| quickNow | 37045 | 1 | — | 0520-settings.js |
| quickSheet | 37046 | 21 | sheetResolve | 0520-settings.js |
| setQuick | 37068 | 6 | — | 0520-settings.js |
| saveSettings | 37079 | 7 | lastSaved | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 37097 | 5 | — | 0530-about.js |
| shareApp | 37103 | 6 | — | 0530-about.js |
| sendFeedback | 37111 | 9 | — | 0530-about.js |
| openAbout | 37120 | 51 | — | 0530-about.js |
| loadLicenses | 37172 | 10 | — | 0530-about.js |
| openLicenses | 37182 | 25 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 37211 | 1 | — | 0540-pro.js |
| proPrompt | 37217 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 37254 | 5 | — | 0540-pro.js |
| openTerms | 37262 | 1 | — | 0540-pro.js |
| cautionLine | 37268 | 4 | — | 0540-pro.js |
| joinSentences | 37273 | 4 | — | 0540-pro.js |
| PRO_FIXED | 37278 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 37290 | 1 | — | 0540-pro.js |
| PRO_LINE | 37292 | 24 | — | 0540-pro.js |
| PRO_INFO | 37317 | 32 | — | 0540-pro.js |
| proFeatures | 37353 | 7 | — | 0540-pro.js |
| proIco | 37383 | 6 | — | 0540-pro.js |
| freeFeatures | 37390 | 6 | — | 0540-pro.js |
| openPro | 37396 | 7 | — | 0540-pro.js |
| proStrip | 37407 | 18 | — | 0540-pro.js |
| fillPro | 37425 | 78 | — | 0540-pro.js |
| buyPro | 37503 | 4 | — | 0540-pro.js |
| restorePro | 37507 | 5 | — | 0540-pro.js |
| proChanged | 37513 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 37529 | 30 | — | 0550-export.js |
| plainNumber | 37564 | 4 | — | 0550-export.js |
| clearHistImport | 37576 | 4 | histImport | 0550-export.js |
| importHistory | 37580 | 6 | histImport | 0550-export.js |
| csvContext | 37601 | 6 | — | 0550-export.js |
| readContext | 37607 | 13 | — | 0550-export.js |
| mapSnapshot | 37620 | 1 | — | 0550-export.js |
| fitFormOk | 37625 | 1 | — | 0550-export.js |
| histArith | 37626 | 1 | — | 0550-export.js |
| histValueOk | 37627 | 1 | — | 0550-export.js |
| saysExact | 37630 | 1 | — | 0550-export.js |
| keptValueOk | 37631 | 1 | — | 0550-export.js |
| histDec | 37639 | 1 | — | 0550-export.js |
| histKindCell | 37647 | 1 | — | 0550-export.js |
| histValueCell | 37655 | 1 | — | 0550-export.js |
| histSolFits | 37658 | 9 | — | 0550-export.js |
| histValueFits | 37670 | 21 | — | 0550-export.js |
| histToolFromFile | 37695 | 15 | — | 0550-export.js |
| exprForm | 37714 | 1 | — | 0550-export.js |
| histKeyExpr | 37715 | 1 | — | 0550-export.js |
| histFromComma | 37717 | 7 | — | 0550-export.js |
| histFromFile | 37728 | 6 | — | 0550-export.js |
| histExprFromFile | 37737 | 4 | — | 0550-export.js |
| histMinute | 37743 | 1 | — | 0550-export.js |
| histFileSame | 37756 | 23 | — | 0550-export.js |
| histAnswerKey | 37782 | 6 | — | 0550-export.js |
| histSameLine | 37791 | 2 | — | 0550-export.js |
| renumberRead | 37797 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 37812 | 6 | — | 0550-export.js |
| parseHistoryFile | 37819 | 98 | — | 0550-export.js |
| histCsvKey | 37942 | 1 | — | 0550-export.js |
| readHistoryFile | 37951 | 85 | histPinned | 0550-export.js |
| historyFileText | 38040 | 1 | — | 0550-export.js |
| exportHistory | 38043 | 18 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 38067 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 38072 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 38080 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 38090 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 38096 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 38105 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 38123 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 38153 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 38176 | 7 | — | 0560-quick-ways-into-the.js |
| saveText | 38188 | 11 | savingWhat | 0560-quick-ways-into-the.js |
| fileSaved | 38199 | 15 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 38237 | 7 | — | 0570-back-pause.js |
| resetKeys | 38248 | 5 | — | 0570-back-pause.js |
| resetSheet | 38253 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 38278 | 12 | — | 0570-back-pause.js |
| undoReady | 38292 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 38296 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 38298 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 38301 | 7 | — | 0570-back-pause.js |
| resetAll | 38308 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 38338 | 5 | — | 0570-back-pause.js |
| putBackDefs | 38347 | 23 | — | 0570-back-pause.js |
| defsOf | 38370 | 1 | — | 0570-back-pause.js |
| namesGone | 38372 | 10 | — | 0570-back-pause.js |
| putBackLater | 38385 | 7 | — | 0570-back-pause.js |
| lostSheet | 38394 | 10 | — | 0570-back-pause.js |
| resetUndo | 38404 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 38465 | 7 | — | 0570-back-pause.js |
| backupPartOf | 38474 | 4 | — | 0570-back-pause.js |
| plainObj | 38478 | 1 | — | 0570-back-pause.js |
| keptInner | 38480 | 1 | — | 0570-back-pause.js |
| nameOk | 38482 | 1 | — | 0570-back-pause.js |
| textOk | 38483 | 1 | — | 0570-back-pause.js |
| defVarOk | 38484 | 1 | — | 0570-back-pause.js |
| defFuncOk | 38485 | 1 | — | 0570-back-pause.js |
| symIdsOk | 38488 | 2 | — | 0570-back-pause.js |
| backupValue | 38491 | 57 | — | 0570-back-pause.js |
| backupCheck | 38551 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 38600 | 4 | — | 0570-back-pause.js |
| utf8Size | 38625 | 10 | — | 0570-back-pause.js |
| megabytes | 38635 | 1 | — | 0570-back-pause.js |
| groupedInt | 38636 | 1 | — | 0570-back-pause.js |
| backupOver | 38638 | 35 | — | 0570-back-pause.js |
| backupData | 38674 | 24 | — | 0570-back-pause.js |
| backupExport | 38698 | 31 | — | 0570-back-pause.js |
| backupSaved | 38730 | 12 | — | 0570-back-pause.js |
| backupImportPick | 38744 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 38762 | 13 | — | 0570-back-pause.js |
| backupArrived | 38776 | 7 | — | 0570-back-pause.js |
| backupSheet | 38784 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 38814 | 1 | — | 0570-back-pause.js |
| defineEach | 38816 | 13 | — | 0570-back-pause.js |
| backupApply | 38829 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 38880 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 38881 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 38914 | 3 | — | 0580-boot.js |
| activeSkin | 38917 | 1 | — | 0580-boot.js |
| skinFace | 38919 | 6 | — | 0580-boot.js |
| openSettingAt | 38926 | 8 | — | 0580-boot.js |
| openThemes | 38935 | 5 | — | 0580-boot.js |
| closeSkinTip | 38945 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 38946 | 21 | skinTip | 0580-boot.js |
| tellBars | 38970 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 38980 | 7 | — | 0580-boot.js |
| addKeyHint | 38988 | 4 | — | 0580-boot.js |
| syncKeyHints | 38992 | 6 | — | 0580-boot.js |
| fitKeyHints | 39000 | 13 | — | 0580-boot.js |
| applyTheme | 39014 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 39045 | 18 | ratesTime | 0580-boot.js |
| localizeStatic | 39070 | 19 | — | 0580-boot.js |
| chooseLanguage | 39092 | 5 | — | 0580-boot.js |
| langAutoLabel | 39098 | 5 | — | 0580-boot.js |
| langAutoNote | 39103 | 1 | — | 0580-boot.js |
| setLanguage | 39104 | 25 | — | 0580-boot.js |
| boot | 39153 | 29 | — | 0580-boot.js |
| startupMark | 39187 | 8 | — | 0580-boot.js |
| startEngine | 39195 | 43 | commitWaiting, engineAsked, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
