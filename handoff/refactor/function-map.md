# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 39,304、ページの関数の一番上の関数 1,804、共有の変数（let）123。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 24777 | 786 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 32954 | 750 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 31972 | 685 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 26197 | 533 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5760 | 270 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| buildConverter | 33871 | 258 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| modelOverlay | 24521 | 251 | 3D plot | 0310-3d-plot-3.js |
| openSections | 27651 | 247 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| simpleTool | 29775 | 220 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openPlot | 14846 | 213 | sliders (1.15.0) | 0190-sliders.js |
| openSettings | 36728 | 208 | settings | 0520-settings.js |
| curveSolidShape | 18229 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 26866 | 202 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 23606 | 196 | 3D plot | 0310-3d-plot-3.js |
| openWhole | 9734 | 191 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 20912 | 189 | 3D plot | 0290-3d-plot-1.js |
| openPhysicsTool | 35020 | 189 | tools | 0480-tools-1.js |
| surfacePaint | 22599 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 21684 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 18452 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| applyHistEdit | 12249 | 161 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| liquidMesh | 23398 | 161 | 3D plot | 0300-3d-plot-2.js |
| notePasteRead | 31565 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 28080 | 154 | user definitions | 0380-user-definitions.js |
| buildVolume3d | 19016 | 146 | volume (3D graph) | 0260-volume.js |
| PHYS | 34716 | 146 | tools | 0480-tools-1.js |
| revShells | 17708 | 145 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| buildRevolution | 17972 | 143 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| casTry | 5059 | 142 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| setupPlotGestures | 15550 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 12419 | 20 | 18 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1888 | 7 | 10 | addToolLine, commitWork, keepResultLine, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2883 | 17 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| histNo | 1709 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 11476 | 40 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1895 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2388 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| ratesTime | 28261 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 8849 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2850 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 28374 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 31844 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1892 | 57 | 2 | keepLine, releaseKept |
| histSel | 1869 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1897 | 8 | 2 | liveCell, liveCellOff |
| page | 2179 | 8 | 2 | setPage, settingsChanged |
| sugData | 13588 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1871 | 5 | 2 | memAdd, memOp |
| backupTip | 38925 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1869 | 4 | 2 | closeNews, showNews |
| fromBand | 1898 | 4 | 2 | hideFromBand, showFromBand |
| committing | 5682 | 4 | 2 | commit, commitWork |
| stopping | 5682 | 4 | 2 | commit, commitWork |
| ansLater | 569 | 3 | 2 | ansAgain, ansBack |
| skinTip | 38990 | 3 | 2 | closeSkinTip, maybeSkinTip |
| toastTimer | 347 | 2 | 2 | hideToast, toast |
| histQuery | 1869 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1897 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1968 | 2 | 2 | autoFold, foldKeys |
| refitT | 865 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 949 | 1 | 2 | openSettings, saveSettings |
| livePending | 1896 | 1 | 2 | exprChanged, showPreview |
| previewAgain | 3604 | 1 | 2 | runPreview, stopPreview |
| commitWaiting | 5682 | 1 | 2 | commitWork, startEngine |
| nextOpts | 12908 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 13588 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 37619 | 1 | 2 | clearHistImport, importHistory |
| savingWhat | 38233 | 1 | 2 | fileSaved, saveText |
| S | 914 | 81 | 1 | openSettings |
| NF | 981 | 46 | 1 | applyNumFmt |
| commaMode | 981 | 30 | 1 | applyNumFmt |
| engineReady | 3604 | 11 | 1 | startEngine |
| ansNos | 1727 | 10 | 1 | setAnsNos |
| PRO | 1267 | 6 | 1 | proChanged |
| dualKeys | 2388 | 6 | 1 | applyDualKeys |
| keysFolded | 2432 | 6 | 1 | foldKeys |
| rpnKeys | 2343 | 5 | 1 | buildKeypad |
| histTouching | 1911 | 4 | 1 | histTouchEnd |
| digitsSeen | 29191 | 4 | 1 | digitsMark |
| histReveal | 1901 | 3 | 1 | revealHistLine |
| pinch | 2028 | 3 | 1 | bindPinch |
| engineName | 37133 | 3 | 1 | startEngine |
| ansFromPage | 579 | 2 | 1 | setAnsFromPage |
| liveRes | 1896 | 2 | 1 | showPreview |
| progEl | 2560 | 2 | 1 | progBand |
| rpnEl | 2760 | 2 | 1 | rpnPaint |
| previewTimer | 3604 | 2 | 1 | exprChanged |
| busyTimer | 5682 | 2 | 1 | commitWork |
| flashTimer | 6053 | 2 | 1 | flashRecorded |
| iRad | 15961 | 2 | 1 | computeCurveSolid |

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
| givenExpr | 3570 | 24 | — | 0090-elements-2.js |
| normalizeField | 3594 | 7 | — | 0090-elements-2.js |
| noteField | 3611 | 9 | — | 0090-elements-2.js |
| stepField | 3620 | 13 | — | 0090-elements-2.js |
| syncTyping | 3635 | 1 | — | 0090-elements-2.js |
| exprChanged | 3636 | 19 | livePending, previewTimer | 0090-elements-2.js |
| withoutOpenTo | 3657 | 1 | — | 0090-elements-2.js |
| asRead | 3658 | 1 | — | 0090-elements-2.js |
| treeProblem | 3660 | 23 | — | 0090-elements-2.js |
| isOpen | 3684 | 1 | — | 0090-elements-2.js |
| updateMathView | 3688 | 32 | — | 0090-elements-2.js |
| sameAsNotation | 3721 | 9 | — | 0090-elements-2.js |
| mathMarks | 3733 | 9 | — | 0090-elements-2.js |
| naturalSource | 3748 | 8 | — | 0090-elements-2.js |
| revealAt | 3756 | 10 | — | 0090-elements-2.js |
| revealIn | 3767 | 5 | — | 0090-elements-2.js |
| inputNotes | 3818 | 72 | — | 0090-elements-2.js |
| withNotes | 3892 | 10 | — | 0090-elements-2.js |
| previewFor | 3904 | 24 | — | 0090-elements-2.js |
| previewAnswer | 3929 | 9 | — | 0090-elements-2.js |
| previewRefs | 3941 | 9 | — | 0090-elements-2.js |
| stopPreview | 3952 | 1 | previewAgain | 0090-elements-2.js |
| runPreview | 3953 | 32 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 3992 | 17 | — | 0090-elements-2.js |
| resultOf | 4011 | 1 | — | 0090-elements-2.js |
| shownText | 4012 | 6 | — | 0090-elements-2.js |
| displayResult | 4018 | 7 | — | 0090-elements-2.js |
| typedAgain | 4029 | 5 | — | 0090-elements-2.js |
| copyResultText | 4034 | 5 | — | 0090-elements-2.js |
| latexOf | 4042 | 31 | — | 0090-elements-2.js |
| unitsTeX | 4076 | 20 | — | 0090-elements-2.js |
| ungroupText | 4098 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 4104 | 4 | — | 0090-elements-2.js |
| resultText | 4108 | 4 | — | 0090-elements-2.js |
| splitMatrices | 4119 | 40 | — | 0090-elements-2.js |
| supText | 4172 | 1 | — | 0090-elements-2.js |
| topApprox | 4174 | 13 | — | 0090-elements-2.js |
| answerWords | 4190 | 6 | — | 0090-elements-2.js |
| resultLines | 4197 | 7 | — | 0090-elements-2.js |
| hasUnits | 4205 | 1 | — | 0090-elements-2.js |
| noEndZeros | 4213 | 7 | — | 0090-elements-2.js |
| numberNodes | 4223 | 41 | — | 0090-elements-2.js |
| plainInto | 4265 | 14 | — | 0090-elements-2.js |
| groupText | 4285 | 14 | — | 0090-elements-2.js |
| mathWords | 4303 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 4367 | 8 | — | 0090-elements-2.js |
| mjRedraw | 4398 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 4435 | 7 | — | 0090-elements-2.js |
| showResult | 4442 | 20 | — | 0090-elements-2.js |
| showReply | 4462 | 1 | — | 0090-elements-2.js |
| fitLines | 4465 | 34 | — | 0090-elements-2.js |
| isMathWord | 4502 | 1 | — | 0090-elements-2.js |
| mathResult | 4505 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4716 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4717 | 6 | — | 0090-elements-2.js |
| argName | 4803 | 8 | — | 0090-elements-2.js |
| argNames | 4811 | 1 | — | 0090-elements-2.js |
| kindText | 4812 | 7 | — | 0090-elements-2.js |
| localMessage | 4821 | 16 | — | 0090-elements-2.js |
| sayable | 4845 | 1 | — | 0090-elements-2.js |
| POLE | 4846 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 4847 | 1 | — | 0090-elements-2.js |
| typedCall | 4849 | 4 | — | 0090-elements-2.js |
| TOO_LARGE | 4853 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 4864 | 1 | — | 0100-giac-1.js |
| casKind | 4868 | 4 | — | 0100-giac-1.js |
| lateReply | 4872 | 1 | — | 0100-giac-1.js |
| casUnsolved | 4874 | 10 | — | 0100-giac-1.js |
| typedDecimal | 4887 | 1 | — | 0100-giac-1.js |
| casApproxOnly | 4888 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 4898 | 7 | — | 0100-giac-1.js |
| casHint | 4906 | 13 | — | 0100-giac-1.js |
| casLoad | 4922 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 4926 | 9 | — | 0100-giac-1.js |
| casFailText | 4937 | 1 | — | 0100-giac-1.js |
| casPlain | 4944 | 1 | — | 0100-giac-1.js |
| casShownPlain | 4945 | 1 | — | 0100-giac-1.js |
| casPlainReply | 4950 | 6 | — | 0100-giac-1.js |
| casChecks | 4959 | 1 | — | 0100-giac-1.js |
| casSame | 4960 | 1 | — | 0100-giac-1.js |
| casClose | 4960 | 1 | — | 0100-giac-1.js |
| casBoolNum | 4961 | 1 | — | 0100-giac-1.js |
| casCheck | 4961 | 1 | — | 0100-giac-1.js |
| casPoleFail | 4968 | 26 | — | 0100-giac-1.js |
| casSidesFail | 4998 | 21 | — | 0100-giac-1.js |
| casAngled | 5024 | 1 | — | 0100-giac-1.js |
| giacPairExact | 5030 | 16 | — | 0100-giac-1.js |
| casSigned | 5049 | 9 | — | 0100-giac-1.js |
| casTry | 5059 | 142 | casUsed | 0100-giac-1.js |
| withGiac | 5207 | 21 | — | 0100-giac-1.js |
| undoneMessage | 5230 | 64 | — | 0100-giac-1.js |
| whyNone | 5295 | 6 | — | 0100-giac-1.js |
| topArgs | 5302 | 10 | — | 0100-giac-1.js |
| orderNote | 5314 | 3 | — | 0100-giac-1.js |
| INFINITE_SUM | 5317 | 1 | — | 0100-giac-1.js |
| engineForm | 5318 | 1 | — | 0100-giac-1.js |
| exactAgain | 5329 | 11 | — | 0100-giac-1.js |
| fixIntegral | 5340 | 32 | — | 0100-giac-1.js |
| QUANTITY | 5378 | 15 | — | 0100-giac-1.js |
| quantityName | 5393 | 1 | — | 0100-giac-1.js |
| dimText | 5395 | 12 | — | 0100-giac-1.js |
| mismatchNote | 5407 | 4 | — | 0100-giac-1.js |
| unitsNamed | 5417 | 11 | — | 0100-giac-1.js |
| targetOf | 5429 | 19 | — | 0100-giac-1.js |
| dimSum | 5449 | 1 | — | 0100-giac-1.js |
| powersOf | 5450 | 1 | — | 0100-giac-1.js |
| sourceOf | 5452 | 17 | — | 0100-giac-1.js |
| KIND_NAME | 5471 | 1 | — | 0100-giac-1.js |
| oneOfKinds | 5472 | 1 | — | 0100-giac-1.js |
| otherKind | 5473 | 1 | — | 0100-giac-1.js |
| nearKind | 5476 | 2 | — | 0100-giac-1.js |
| showUnitLine | 5532 | 25 | — | 0100-giac-1.js |
| showPreview | 5565 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 5577 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 5578 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 5579 | 39 | — | 0100-giac-1.js |
| inchHint | 5621 | 10 | — | 0100-giac-1.js |
| zeroPowIn | 5635 | 1 | — | 0100-giac-1.js |
| symbolNote | 5638 | 21 | — | 0100-giac-1.js |
| inNote | 5660 | 4 | — | 0100-giac-1.js |
| inchNote | 5664 | 10 | — | 0100-giac-1.js |
| cutMessage | 5675 | 6 | — | 0100-giac-1.js |
| fieldEnd | 5697 | 1 | — | 0100-giac-1.js |
| fieldStep | 5698 | 1 | — | 0100-giac-1.js |
| later | 5699 | 1 | — | 0100-giac-1.js |
| waits | 5700 | 1 | — | 0100-giac-1.js |
| commit | 5721 | 17 | committing, stopping | 0100-giac-1.js |
| sayNote | 5740 | 5 | — | 0100-giac-1.js |
| unanswered | 5747 | 7 | — | 0100-giac-1.js |
| exactCame | 5757 | 3 | — | 0100-giac-1.js |
| commitWork | 5760 | 270 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 6045 | 1 | — | 0100-giac-1.js |
| keptStale | 6046 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 6050 | 1 | — | 0100-giac-1.js |
| flashRecorded | 6054 | 8 | flashTimer | 0100-giac-1.js |
| keptShow | 6064 | 12 | — | 0100-giac-1.js |
| keepLine | 6076 | 37 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 6117 | 20 | — | 0100-giac-1.js |
| releaseKept | 6139 | 31 | kept | 0100-giac-1.js |
| keptRoom | 6171 | 1 | — | 0100-giac-1.js |
| keptCut | 6178 | 50 | — | 0100-giac-1.js |
| keptStillNewest | 6229 | 5 | — | 0100-giac-1.js |
| refreshDefined | 6254 | 15 | defCount | 0100-giac-1.js |
| saveArgs | 6287 | 16 | — | 0100-giac-1.js |
| definitionKept | 6305 | 23 | — | 0100-giac-1.js |
| definitionMade | 6328 | 11 | — | 0100-giac-1.js |
| setInput | 6339 | 12 | — | 0100-giac-1.js |
| hasAns | 6357 | 1 | — | 0110-giac-2.js |
| ansResolved | 6358 | 14 | — | 0110-giac-2.js |
| nativeFailed | 6379 | 7 | — | 0110-giac-2.js |
| announce | 6411 | 7 | — | 0110-giac-2.js |
| formBoxes | 6444 | 1 | — | 0110-giac-2.js |
| cfRow | 6446 | 1 | — | 0110-giac-2.js |
| cfCol | 6447 | 1 | — | 0110-giac-2.js |
| cfOp | 6448 | 1 | — | 0110-giac-2.js |
| cfBig | 6449 | 1 | — | 0110-giac-2.js |
| cfT | 6450 | 1 | — | 0110-giac-2.js |
| cfLbl | 6451 | 1 | — | 0110-giac-2.js |
| textWidth | 6551 | 1 | — | 0110-giac-2.js |
| cfTeX | 6553 | 1 | — | 0110-giac-2.js |
| renderTeX | 6554 | 4 | — | 0110-giac-2.js |
| scanBox | 6562 | 11 | — | 0110-giac-2.js |
| boxText | 6574 | 5 | — | 0110-giac-2.js |
| asUnknown | 6582 | 5 | — | 0110-giac-2.js |
| formUnknown | 6590 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 6592 | 9 | — | 0110-giac-2.js |
| formVar | 6602 | 5 | — | 0110-giac-2.js |
| formValue | 6607 | 10 | — | 0110-giac-2.js |
| eqNames | 6618 | 4 | — | 0110-giac-2.js |
| countEq | 6622 | 1 | — | 0110-giac-2.js |
| formProblems | 6624 | 36 | — | 0110-giac-2.js |
| formMissing | 6661 | 9 | — | 0110-giac-2.js |
| openForm | 6671 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6794 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6856 | 24 | — | 0110-giac-2.js |
| matrixLayout | 6880 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 6930 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 6934 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 6969 | 7 | — | 0110-giac-2.js |
| showCellPos | 6976 | 5 | — | 0110-giac-2.js |
| matrixExpr | 6981 | 27 | — | 0110-giac-2.js |
| equationsLayout | 7010 | 10 | — | 0110-giac-2.js |
| saveEqCells | 7020 | 1 | — | 0110-giac-2.js |
| buildEquations | 7021 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 7055 | 2 | — | 0110-giac-2.js |
| removeEquation | 7057 | 10 | — | 0110-giac-2.js |
| eqVarNames | 7068 | 6 | — | 0110-giac-2.js |
| eqSide | 7075 | 5 | — | 0110-giac-2.js |
| solveExpr | 7080 | 13 | — | 0110-giac-2.js |
| matrixProblem | 7094 | 4 | — | 0110-giac-2.js |
| closeForm | 7098 | 11 | editTarget | 0110-giac-2.js |
| formNext | 7110 | 4 | — | 0110-giac-2.js |
| focusBox | 7117 | 8 | editTarget | 0110-giac-2.js |
| formMove | 7126 | 11 | — | 0110-giac-2.js |
| formEnter | 7140 | 17 | — | 0110-giac-2.js |
| formChanged | 7157 | 68 | — | 0110-giac-2.js |
| revealResult | 7229 | 14 | — | 0110-giac-2.js |
| formInsert | 7244 | 17 | — | 0110-giac-2.js |
| formCalculate | 7261 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 7294 | 8 | — | 0110-giac-2.js |
| formRestore | 7302 | 8 | — | 0110-giac-2.js |
| formRemember | 7311 | 19 | — | 0110-giac-2.js |
| keepDraft | 7333 | 5 | — | 0110-giac-2.js |
| updateFormBar | 7338 | 5 | — | 0110-giac-2.js |
| formStep | 7344 | 14 | — | 0110-giac-2.js |
| formClear | 7358 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 7369 | 23 | — | 0110-giac-2.js |
| matrixCells | 7393 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 7403 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 7416 | 8 | — | 0110-giac-2.js |
| tableIn | 7433 | 18 | — | 0110-giac-2.js |
| splitRow | 7451 | 1 | — | 0110-giac-2.js |
| pasteValue | 7467 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 7475 | 10 | — | 0110-giac-2.js |
| pastedValues | 7486 | 7 | — | 0110-giac-2.js |
| pastedCells | 7494 | 8 | — | 0110-giac-2.js |
| pasteText | 7504 | 6 | — | 0110-giac-2.js |
| clipApi | 7513 | 1 | — | 0110-giac-2.js |
| clipShow | 7516 | 4 | — | 0110-giac-2.js |
| clipLook | 7520 | 8 | — | 0110-giac-2.js |
| clipPaste | 7528 | 11 | — | 0110-giac-2.js |
| pasteChoice | 7541 | 62 | — | 0110-giac-2.js |
| pastedExpr | 7610 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 7619 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 7648 | 27 | — | 0110-giac-2.js |
| parseBlock | 7676 | 14 | — | 0110-giac-2.js |
| matrixPaste | 7690 | 21 | — | 0110-giac-2.js |
| formPaste | 7711 | 28 | — | 0110-giac-2.js |
| splitTop | 7741 | 11 | — | 0110-giac-2.js |
| formFromExpr | 7752 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 7795 | 9 | — | 0110-giac-2.js |
| hasX | 7810 | 1 | — | 0110-giac-2.js |
| r6 | 7811 | 1 | — | 0110-giac-2.js |
| eqVars | 7812 | 4 | — | 0110-giac-2.js |
| formGraphable | 7816 | 19 | — | 0110-giac-2.js |
| resultNumbers | 7836 | 12 | — | 0110-giac-2.js |
| around | 7848 | 1 | — | 0110-giac-2.js |
| pairText | 7850 | 1 | — | 0110-giac-2.js |
| formGraph | 7851 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 7935 | 11 | — | 0120-giac-3.js |
| plotSystem | 7947 | 15 | — | 0120-giac-3.js |
| matrixRows | 7973 | 15 | — | 0120-giac-3.js |
| graphRoute | 7988 | 39 | — | 0120-giac-3.js |
| graphOf | 8027 | 23 | — | 0120-giac-3.js |
| graphLabel | 8051 | 2 | — | 0120-giac-3.js |
| plottable | 8058 | 3 | — | 0120-giac-3.js |
| updateNextBox | 8067 | 1 | — | 0120-giac-3.js |
| beforeClose | 8069 | 4 | — | 0120-giac-3.js |
| selectBox | 8075 | 17 | — | 0120-giac-3.js |
| firstPart | 8094 | 1 | — | 0120-giac-3.js |
| referenceParts | 8108 | 1 | — | 0120-giac-3.js |
| referenceText | 8109 | 1 | — | 0120-giac-3.js |
| replaceRefs | 8110 | 1 | — | 0120-giac-3.js |
| lineRefs | 8112 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 8113 | 20 | — | 0120-giac-3.js |
| bareOfRefs | 8140 | 1 | — | 0120-giac-3.js |
| resolveRefs | 8162 | 1 | — | 0120-giac-3.js |
| asValue | 8165 | 1 | — | 0120-giac-3.js |
| refsPut | 8167 | 23 | — | 0120-giac-3.js |
| putAns | 8196 | 8 | — | 0120-giac-3.js |
| ansPutIn | 8207 | 1 | — | 0120-giac-3.js |
| isOwnName | 8218 | 1 | — | 0120-giac-3.js |
| ansApart | 8219 | 1 | — | 0120-giac-3.js |
| ansFixed | 8220 | 12 | — | 0120-giac-3.js |
| ansNot | 8232 | 4 | — | 0120-giac-3.js |
| expandHistRefs | 8246 | 1 | — | 0120-giac-3.js |
| hasConstant | 8279 | 4 | — | 0120-giac-3.js |
| rowValue | 8284 | 9 | — | 0120-giac-3.js |
| insertText | 8297 | 1 | — | 0120-giac-3.js |
| wrapValue | 8298 | 1 | — | 0120-giac-3.js |
| shownRoundNote | 8301 | 7 | — | 0120-giac-3.js |
| roundHowText | 8309 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 8315 | 1 | — | 0120-giac-3.js |
| approxDecimal | 8321 | 1 | — | 0120-giac-3.js |
| sureZeros | 8326 | 5 | — | 0120-giac-3.js |
| farFrom | 8332 | 8 | — | 0120-giac-3.js |
| halfUlp | 8341 | 1 | — | 0120-giac-3.js |
| keptValue | 8349 | 11 | — | 0120-giac-3.js |
| applyUnc | 8362 | 1 | — | 0120-giac-3.js |
| settlePM | 8367 | 1 | — | 0120-giac-3.js |
| settleUnc | 8372 | 24 | — | 0120-giac-3.js |
| pmRight | 8413 | 1 | — | 0120-giac-3.js |
| lossKind | 8414 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 8429 | 1 | — | 0120-giac-3.js |
| lossFound | 8433 | 18 | — | 0120-giac-3.js |
| settleLoss | 8453 | 35 | — | 0120-giac-3.js |
| lossPreview | 8490 | 6 | — | 0120-giac-3.js |
| decParts | 8498 | 1 | — | 0120-giac-3.js |
| sigDigits | 8500 | 1 | — | 0120-giac-3.js |
| roundSig | 8502 | 1 | — | 0120-giac-3.js |
| decAgree | 8504 | 1 | — | 0120-giac-3.js |
| curPrecision | 8506 | 1 | — | 0120-giac-3.js |
| ansPrecision | 8510 | 1 | — | 0120-giac-3.js |
| ansBack | 8526 | 10 | ansLater | 0120-giac-3.js |
| isSure | 8544 | 1 | — | 0120-giac-3.js |
| bigGet | 8550 | 1 | — | 0120-giac-3.js |
| forgetWorked | 8553 | 1 | — | 0120-giac-3.js |
| bigTried | 8554 | 1 | — | 0120-giac-3.js |
| hpGet | 8555 | 1 | — | 0120-giac-3.js |
| selUnc | 8559 | 5 | — | 0120-giac-3.js |
| lineUsable | 8565 | 1 | — | 0120-giac-3.js |
| refApprox | 8567 | 7 | — | 0120-giac-3.js |
| refineRefs | 8578 | 36 | — | 0120-giac-3.js |
| askExact | 8624 | 8 | — | 0120-giac-3.js |
| askValue | 8632 | 14 | — | 0120-giac-3.js |
| sameAsShown | 8648 | 23 | — | 0120-giac-3.js |
| knowSure | 8673 | 26 | — | 0120-giac-3.js |
| sureRefs | 8700 | 6 | — | 0120-giac-3.js |
| lineAgain | 8711 | 1 | — | 0120-giac-3.js |
| ungrouped | 8712 | 1 | — | 0120-giac-3.js |
| bigExact | 8713 | 28 | — | 0120-giac-3.js |
| endsWithValue | 8754 | 11 | — | 0120-giac-3.js |
| startsWithValue | 8766 | 6 | — | 0120-giac-3.js |
| isFunctionName | 8772 | 4 | — | 0120-giac-3.js |
| insertResult | 8777 | 37 | tapRef | 0120-giac-3.js |
| addTapMark | 8816 | 9 | — | 0120-giac-3.js |
| dropTapMark | 8825 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 8827 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 8833 | 1 | — | 0120-giac-3.js |
| paintTapMark | 8834 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 8842 | 1 | — | 0120-giac-3.js |
| renderHistory | 8850 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 8889 | 4 | — | 0120-giac-3.js |
| drawOlder | 8893 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 8908 | 1 | — | 0120-giac-3.js |
| prettyExpr | 8912 | 12 | — | 0120-giac-3.js |
| historyItem | 8925 | 61 | — | 0120-giac-3.js |
| fitResultBox | 8988 | 21 | — | 0120-giac-3.js |
| fitMatrices | 9014 | 16 | — | 0120-giac-3.js |
| oneItems | 9037 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 9038 | 1 | — | 0120-giac-3.js |
| oneLineMay | 9039 | 11 | — | 0120-giac-3.js |
| oneLines | 9050 | 14 | — | 0120-giac-3.js |
| edgeFade | 9066 | 6 | — | 0120-giac-3.js |
| fadeSel | 9076 | 1 | — | 0120-giac-3.js |
| fadesIn | 9077 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 9090 | 9 | — | 0120-giac-3.js |
| bindLongPress | 9102 | 27 | — | 0120-giac-3.js |
| placeNumbers | 9133 | 46 | numQ | 0120-giac-3.js |
| lineFsMax | 9185 | 1 | — | 0120-giac-3.js |
| lineFsApply | 9186 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 9194 | 34 | sheetResolve | 0120-giac-3.js |
| menuName | 9229 | 1 | — | 0120-giac-3.js |
| historyMenu | 9230 | 93 | — | 0120-giac-3.js |
| functionOfX | 9326 | 8 | — | 0120-giac-3.js |
| outerParens | 9335 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 9354 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 9413 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 9423 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 9433 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 9446 | 5 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 9451 | 11 | — | 0130-next-steps-and-details-1.js |
| formSays | 9463 | 1 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 9465 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 9478 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 9481 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 9501 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 9507 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 9508 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 9515 | 26 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 9545 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 9546 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 9550 | 18 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 9568 | 109 | — | 0130-next-steps-and-details-1.js |
| detailRows | 9686 | 41 | — | 0130-next-steps-and-details-1.js |
| openWhole | 9734 | 191 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 9925 | 61 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 9987 | 34 | — | 0130-next-steps-and-details-1.js |
| unitRows | 10022 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 10043 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 11157 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 11171 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 11174 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 11180 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 11181 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 11198 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 11202 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 11203 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 11215 | 8 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 11225 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 11287 | 38 | — | 0140-next-steps-and-details-2.js |
| openSteps | 11327 | 132 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 11460 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 11502 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 11509 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 11510 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 11522 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 11523 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 11524 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 11525 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 11531 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 11557 | 1 | — | 0150-a-line-of-the.js |
| toolLinePassed | 11571 | 7 | — | 0150-a-line-of-the.js |
| addToolLine | 11578 | 16 | histPinned | 0150-a-line-of-the.js |
| syncLiveRow | 11594 | 62 | — | 0150-a-line-of-the.js |
| liveCell | 11663 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 11705 | 7 | — | 0150-a-line-of-the.js |
| caretX | 11714 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 11723 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 11732 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 11742 | 14 | — | 0150-a-line-of-the.js |
| caretKept | 11758 | 7 | — | 0150-a-line-of-the.js |
| caretDown | 11766 | 5 | — | 0150-a-line-of-the.js |
| revealCaret | 11772 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 11788 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 11793 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 11805 | 1 | — | 0150-a-line-of-the.js |
| escRe | 11806 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 11808 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 11811 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 11817 | 9 | — | 0150-a-line-of-the.js |
| mayHide | 11830 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 11831 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 11833 | 6 | — | 0150-a-line-of-the.js |
| noAnsYet | 11840 | 4 | — | 0150-a-line-of-the.js |
| ansGone | 11858 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 11869 | 1 | — | 0150-a-line-of-the.js |
| editRefs | 11874 | 17 | — | 0150-a-line-of-the.js |
| ownAns | 11895 | 9 | — | 0150-a-line-of-the.js |
| heldFor | 11905 | 6 | — | 0150-a-line-of-the.js |
| memValue | 11915 | 6 | — | 0150-a-line-of-the.js |
| memPut | 11922 | 1 | — | 0150-a-line-of-the.js |
| snapEntry | 11930 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 11931 | 1 | — | 0150-a-line-of-the.js |
| usedBelow | 11980 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 11984 | 10 | — | 0150-a-line-of-the.js |
| recalcNamed | 11994 | 44 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 12043 | 14 | — | 0150-a-line-of-the.js |
| defAbove | 12061 | 1 | — | 0150-a-line-of-the.js |
| usedNames | 12062 | 1 | — | 0150-a-line-of-the.js |
| namesOf | 12063 | 1 | — | 0150-a-line-of-the.js |
| isFunction | 12064 | 1 | — | 0150-a-line-of-the.js |
| usedInDef | 12067 | 4 | — | 0150-a-line-of-the.js |
| namesAt | 12072 | 6 | — | 0150-a-line-of-the.js |
| namesPast | 12079 | 1 | — | 0150-a-line-of-the.js |
| giveLine | 12082 | 13 | — | 0150-a-line-of-the.js |
| giveNames | 12095 | 1 | — | 0150-a-line-of-the.js |
| namesBack | 12097 | 7 | — | 0150-a-line-of-the.js |
| editDependents | 12108 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 12116 | 25 | — | 0150-a-line-of-the.js |
| isAnsNow | 12144 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 12146 | 14 | — | 0150-a-line-of-the.js |
| redrawEntries | 12160 | 12 | — | 0150-a-line-of-the.js |
| revealHistLine | 12176 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 12210 | 11 | — | 0150-a-line-of-the.js |
| madeOf | 12224 | 6 | — | 0150-a-line-of-the.js |
| oneNumber | 12231 | 1 | — | 0150-a-line-of-the.js |
| readingNote | 12232 | 7 | — | 0150-a-line-of-the.js |
| heldHistEdit | 12244 | 5 | — | 0150-a-line-of-the.js |
| applyHistEdit | 12249 | 161 | histEdit | 0150-a-line-of-the.js |
| tapButton | 12411 | 6 | — | 0150-a-line-of-the.js |
| sheet | 12421 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 12439 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 12448 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 12469 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 12475 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 12496 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 12502 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 12512 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 12527 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 12559 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 12564 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 12603 | 15 | undoText | 0150-a-line-of-the.js |
| sheetName | 12633 | 4 | — | 0150-a-line-of-the.js |
| layers | 12637 | 17 | — | 0150-a-line-of-the.js |
| panel | 12656 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 12701 | 72 | — | 0150-a-line-of-the.js |
| fitTitle | 12776 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 12784 | 13 | — | 0150-a-line-of-the.js |
| recalcWithDigits | 12801 | 50 | — | 0150-a-line-of-the.js |
| openRates | 12852 | 27 | ratesTime | 0150-a-line-of-the.js |
| promptSheet | 12882 | 20 | sheetResolve | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 12909 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 12914 | 14 | — | 0160-examples.js |
| runStarter | 12928 | 6 | nextOpts | 0160-examples.js |
| inRadians | 12938 | 1 | — | 0160-examples.js |
| useExample | 13080 | 4 | — | 0160-examples.js |
| openExamples | 13084 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 13120 | 8 | — | 0170-catalogs.js |
| readCatalog | 13135 | 33 | — | 0170-catalogs.js |
| addPrefixed | 13201 | 8 | — | 0170-catalogs.js |
| addCurrencies | 13209 | 7 | — | 0170-catalogs.js |
| catName | 13257 | 1 | — | 0170-catalogs.js |
| openCatalog | 13427 | 68 | — | 0170-catalogs.js |
| localName | 13500 | 8 | — | 0170-catalogs.js |
| catalogRow | 13508 | 39 | — | 0170-catalogs.js |
| syntaxArgs | 13548 | 6 | — | 0170-catalogs.js |
| argSep | 13556 | 1 | — | 0170-catalogs.js |
| syntaxText | 13557 | 9 | — | 0170-catalogs.js |
| functionTemplate | 13568 | 4 | — | 0170-catalogs.js |
| useItem | 13572 | 5 | — | 0170-catalogs.js |
| unitText | 13615 | 5 | — | 0170-catalogs.js |
| loadSugData | 13620 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 13627 | 26 | sugData | 0170-catalogs.js |
| sugContext | 13655 | 16 | — | 0170-catalogs.js |
| lookupUnit | 13671 | 15 | — | 0170-catalogs.js |
| unitsIn | 13688 | 14 | — | 0170-catalogs.js |
| unitNote | 13702 | 1 | — | 0170-catalogs.js |
| conversionChips | 13740 | 13 | — | 0170-catalogs.js |
| nameChips | 13755 | 40 | — | 0170-catalogs.js |
| unitCategory | 13796 | 4 | — | 0170-catalogs.js |
| showSuggest | 13800 | 11 | — | 0170-catalogs.js |
| applySuggest | 13812 | 22 | — | 0170-catalogs.js |
| ARG_WORDS | 13839 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 13881 | 62 | — | 0170-catalogs.js |
| argContext | 13949 | 18 | — | 0170-catalogs.js |
| updateArgHint | 13967 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 14004 | 16 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 14036 | 1 | — | 0180-plot.js |
| topParts | 14038 | 12 | — | 0180-plot.js |
| topEquals | 14051 | 9 | — | 0180-plot.js |
| polarText | 14061 | 1 | — | 0180-plot.js |
| lineItems | 14063 | 28 | — | 0180-plot.js |
| equal2dKey | 14095 | 1 | — | 0180-plot.js |
| equal2dFor | 14096 | 9 | — | 0180-plot.js |
| plotItems | 14105 | 7 | — | 0180-plot.js |
| itemDefines | 14115 | 1 | — | 0180-plot.js |
| boxKind | 14130 | 1 | — | 0180-plot.js |
| tRange | 14132 | 1 | — | 0180-plot.js |
| sampleCurve | 14134 | 28 | — | 0180-plot.js |
| marchCells | 14164 | 48 | — | 0180-plot.js |
| gridAxis | 14212 | 1 | — | 0180-plot.js |
| computeImplicit | 14214 | 50 | — | 0180-plot.js |
| implicitWindow | 14265 | 8 | — | 0180-plot.js |
| shownExpr | 14276 | 1 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 14288 | 1 | — | 0190-sliders.js |
| fkLetters | 14291 | 4 | — | 0190-sliders.js |
| sliderLetters | 14295 | 10 | — | 0190-sliders.js |
| withSliders | 14306 | 4 | — | 0190-sliders.js |
| sliderOf | 14313 | 9 | — | 0190-sliders.js |
| sliderSet | 14322 | 5 | — | 0190-sliders.js |
| sliderValues | 14327 | 5 | — | 0190-sliders.js |
| sliderShown | 14332 | 1 | — | 0190-sliders.js |
| sliderBox | 14335 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 14463 | 22 | — | 0190-sliders.js |
| sliderGif | 14487 | 39 | — | 0190-sliders.js |
| frameWithBand | 14527 | 12 | — | 0190-sliders.js |
| closedCurve | 14541 | 6 | — | 0190-sliders.js |
| selfCrossings | 14553 | 35 | — | 0190-sliders.js |
| crossesItself | 14588 | 40 | — | 0190-sliders.js |
| polarCover | 14637 | 42 | — | 0190-sliders.js |
| overlapShare | 14679 | 38 | — | 0190-sliders.js |
| polarAreaParts | 14719 | 31 | — | 0190-sliders.js |
| curvesBoxOf | 14750 | 1 | — | 0190-sliders.js |
| curveValue | 14751 | 21 | — | 0190-sliders.js |
| curveToolsChanged | 14772 | 23 | — | 0190-sliders.js |
| computeCurves | 14795 | 12 | — | 0190-sliders.js |
| curvesBox | 14808 | 8 | — | 0190-sliders.js |
| drawCurves | 14816 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 14836 | 10 | — | 0190-sliders.js |
| openPlot | 14846 | 213 | — | 0190-sliders.js |
| openPlotWith | 15067 | 30 | — | 0190-sliders.js |
| askEngine | 15102 | 4 | — | 0190-sliders.js |
| askNumber | 15111 | 4 | — | 0190-sliders.js |
| askText | 15117 | 1 | — | 0190-sliders.js |
| withoutC | 15121 | 8 | — | 0190-sliders.js |
| applyPending | 15130 | 45 | — | 0190-sliders.js |
| compute | 15175 | 98 | — | 0190-sliders.js |
| autoView | 15273 | 50 | — | 0190-sliders.js |
| ctlRoom | 15324 | 4 | — | 0190-sliders.js |
| withoutRoom | 15329 | 5 | — | 0190-sliders.js |
| gifRoom | 15335 | 5 | — | 0190-sliders.js |
| niceStep | 15340 | 6 | — | 0190-sliders.js |
| fmt | 15347 | 7 | — | 0190-sliders.js |
| gridValues | 15356 | 8 | — | 0190-sliders.js |
| viewOk | 15365 | 4 | — | 0190-sliders.js |
| draw | 15369 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 15480 | 27 | — | 0190-sliders.js |
| shortValue | 15509 | 10 | — | 0190-sliders.js |
| zoom | 15519 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 15550 | 134 | — | 0190-sliders.js |
| showPoint | 15684 | 22 | — | 0190-sliders.js |
| setItems | 15707 | 29 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 15739 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 15787 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 15788 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 15793 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 15809 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 15813 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 15814 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 15829 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 15858 | 10 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 15872 | 21 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 15897 | 52 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 15959 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 15964 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 15965 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 15967 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 15971 | 10 | — | 0210-integrals-for-lengths-areas.js |
| arcText | 15983 | 13 | — | 0210-integrals-for-lengths-areas.js |
| symText | 15997 | 5 | — | 0210-integrals-for-lengths-areas.js |
| surfaceText | 16003 | 4 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 16012 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 16038 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 16056 | 22 | — | 0210-integrals-for-lengths-areas.js |
| halved | 16080 | 10 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 16092 | 8 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 16101 | 1 | — | 0210-integrals-for-lengths-areas.js |
| nothing | 16104 | 1 | — | 0210-integrals-for-lengths-areas.js |
| trusted | 16106 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 16114 | 14 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 16134 | 22 | — | 0210-integrals-for-lengths-areas.js |
| simpsonTurn | 16157 | 8 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 16165 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 16167 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 16181 | 26 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 16207 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 16209 | 5 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 16215 | 15 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 16230 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 16238 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 16240 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 16260 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 16283 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 16289 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 16296 | 19 | — | 0220-only-where-the-functions.js |
| realIntervals | 16318 | 30 | — | 0220-only-where-the-functions.js |
| fineSamples | 16349 | 4 | — | 0220-only-where-the-functions.js |
| endSamples | 16355 | 6 | — | 0220-only-where-the-functions.js |
| breakIn | 16365 | 31 | — | 0220-only-where-the-functions.js |
| breaksOf | 16397 | 19 | — | 0220-only-where-the-functions.js |
| valuesAt | 16417 | 1 | — | 0220-only-where-the-functions.js |
| smoothAt | 16419 | 9 | — | 0220-only-where-the-functions.js |
| cornerIn | 16429 | 16 | — | 0220-only-where-the-functions.js |
| topIn | 16447 | 7 | — | 0220-only-where-the-functions.js |
| partsAt | 16455 | 5 | — | 0220-only-where-the-functions.js |
| zerosTouched | 16462 | 14 | — | 0220-only-where-the-functions.js |
| intersectParts | 16479 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 16491 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 16504 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 16506 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 16511 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 16517 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 16518 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 16520 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 16521 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 16528 | 8 | — | 0220-only-where-the-functions.js |
| curveRange | 16538 | 6 | — | 0220-only-where-the-functions.js |
| curveOwn | 16546 | 51 | — | 0220-only-where-the-functions.js |
| cuspsOf | 16598 | 19 | — | 0220-only-where-the-functions.js |
| arcByValues | 16619 | 4 | — | 0220-only-where-the-functions.js |
| roughly | 16624 | 7 | — | 0220-only-where-the-functions.js |
| integralInPieces | 16632 | 12 | — | 0220-only-where-the-functions.js |
| curveLength | 16647 | 29 | — | 0220-only-where-the-functions.js |
| computeLength | 16679 | 63 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 16748 | 65 | — | 0230-area.js |
| syncAreaBox | 16814 | 8 | — | 0230-area.js |
| setAreaOpen | 16824 | 11 | — | 0230-area.js |
| revToggled | 16837 | 11 | — | 0230-area.js |
| revFailed | 16856 | 6 | — | 0230-area.js |
| revLit | 16862 | 1 | — | 0230-area.js |
| revTo3d | 16863 | 25 | — | 0230-area.js |
| revHint | 16890 | 13 | — | 0230-area.js |
| revReady | 16905 | 7 | — | 0230-area.js |
| buildShapes | 16916 | 27 | — | 0230-area.js |
| buildShapes2d | 16943 | 1 | — | 0230-area.js |
| drawShape2d | 16946 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 16958 | 23 | — | 0230-area.js |
| areaG | 16981 | 1 | — | 0230-area.js |
| areaTyped | 16985 | 1 | — | 0230-area.js |
| areaPairChanged | 16986 | 69 | — | 0230-area.js |
| areaEdgeMoved | 17058 | 16 | — | 0230-area.js |
| findCrossings | 17078 | 44 | — | 0230-area.js |
| crossingsOver | 17125 | 12 | — | 0230-area.js |
| short | 17138 | 1 | — | 0230-area.js |
| splitRoots | 17140 | 8 | — | 0230-area.js |
| computeArea | 17151 | 12 | — | 0230-area.js |
| areaNotDrawn | 17164 | 10 | — | 0230-area.js |
| areaKey | 17175 | 4 | — | 0230-area.js |
| showAreaMode | 17179 | 7 | — | 0230-area.js |
| setAreaMode | 17186 | 11 | — | 0230-area.js |
| revealArea | 17198 | 9 | — | 0230-area.js |
| computeAreaOnly | 17208 | 95 | — | 0230-area.js |
| seriesY | 17305 | 11 | — | 0230-area.js |
| drawArea | 17316 | 88 | — | 0230-area.js |
| fmtK | 17405 | 5 | — | 0230-area.js |
| revState | 17411 | 4 | — | 0230-area.js |
| revUndoable | 17415 | 12 | — | 0230-area.js |
| revRestore | 17427 | 7 | — | 0230-area.js |
| revOpen | 17435 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 17454 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 17455 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 17457 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 17462 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 17474 | 1 | — | 0240-solids-of-revolution.js |
| revInside | 17477 | 11 | — | 0240-solids-of-revolution.js |
| revSolve | 17490 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 17505 | 48 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 17554 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 17561 | 5 | — | 0240-solids-of-revolution.js |
| poleEndless | 17568 | 8 | — | 0240-solids-of-revolution.js |
| revIntegral | 17579 | 21 | — | 0240-solids-of-revolution.js |
| areaByPieces | 17602 | 20 | — | 0240-solids-of-revolution.js |
| areaAgrees | 17623 | 12 | — | 0240-solids-of-revolution.js |
| revConst | 17637 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 17647 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 17651 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 17706 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 17708 | 145 | — | 0240-solids-of-revolution.js |
| revSymmetric | 17854 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 17881 | 88 | — | 0240-solids-of-revolution.js |
| buildRevolution | 17972 | 143 | — | 0240-solids-of-revolution.js |
| revPappus | 18118 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 18150 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 18163 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 18179 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 18180 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 18182 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 18194 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 18207 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 18214 | 4 | — | 0240-solids-of-revolution.js |
| radText | 18218 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 18229 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 18435 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 18452 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 18618 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 18636 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 18639 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 18663 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 18683 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 18690 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 18715 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 18728 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 18794 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 18907 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 18942 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 18955 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 18985 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 19007 | 1 | — | 0260-volume.js |
| shapeTo3d | 19009 | 7 | — | 0260-volume.js |
| buildVolume3d | 19016 | 146 | — | 0260-volume.js |
| volumeAuto | 19164 | 10 | — | 0260-volume.js |
| volumeAndSurface | 19176 | 7 | — | 0260-volume.js |
| drawSphere | 19185 | 26 | — | 0260-volume.js |
| clearVolume | 19212 | 8 | — | 0260-volume.js |
| setVolumeShade | 19222 | 15 | — | 0260-volume.js |
| solidNow | 19245 | 7 | — | 0260-volume.js |
| showSolidValues | 19252 | 17 | — | 0260-volume.js |
| solidRefresh | 19270 | 4 | — | 0260-volume.js |
| closeVolumeBox | 19275 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 19282 | 30 | — | 0260-volume.js |
| volumeSetup | 19313 | 10 | — | 0260-volume.js |
| realRegion | 19333 | 10 | — | 0260-volume.js |
| findRealRegion | 19343 | 58 | — | 0260-volume.js |
| signChanges | 19402 | 9 | — | 0260-volume.js |
| polar | 19411 | 1 | — | 0260-volume.js |
| regionExpr | 19414 | 6 | — | 0260-volume.js |
| regionNumeric | 19422 | 10 | — | 0260-volume.js |
| regionDigits | 19433 | 1 | — | 0260-volume.js |
| regionExact | 19439 | 1 | — | 0260-volume.js |
| regionIntegral | 19442 | 8 | — | 0260-volume.js |
| aboutValue | 19451 | 1 | — | 0260-volume.js |
| computeVolume | 19454 | 32 | — | 0260-volume.js |
| encOffer | 19489 | 9 | — | 0260-volume.js |
| computeSurface | 19500 | 71 | — | 0260-volume.js |
| encD | 19594 | 1 | — | 0260-volume.js |
| encGrid | 19596 | 5 | — | 0260-volume.js |
| encParts | 19602 | 22 | — | 0260-volume.js |
| encEdge | 19626 | 14 | — | 0260-volume.js |
| nearSimples | 19641 | 12 | — | 0260-volume.js |
| nearSimple | 19653 | 1 | — | 0260-volume.js |
| shiftSq | 19655 | 1 | — | 0260-volume.js |
| encValues | 19657 | 1 | — | 0260-volume.js |
| encRound | 19659 | 39 | — | 0260-volume.js |
| encRect | 19700 | 33 | — | 0260-volume.js |
| encSum | 19735 | 28 | — | 0260-volume.js |
| encNumeric | 19765 | 6 | — | 0260-volume.js |
| encText | 19772 | 12 | — | 0260-volume.js |
| encExpr | 19786 | 13 | — | 0260-volume.js |
| encIntegral | 19801 | 20 | — | 0260-volume.js |
| encRegion | 19824 | 34 | — | 0260-volume.js |
| computeEnclosed | 19859 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 19949 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 19950 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 19963 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 19975 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 19996 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 19998 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 20098 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 20171 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 20188 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 20188 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 20190 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 20198 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 20213 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 20221 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 20227 | 33 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 20262 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 20272 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 20284 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 20368 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 20374 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 20383 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 20462 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 20464 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 20473 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 20498 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 20529 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 20595 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 20615 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 20628 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 20639 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 20640 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 20646 | 1 | — | 0280-samples-for-the-graphs.js |
| lifeNum | 20704 | 1 | — | 0280-samples-for-the-graphs.js |
| bigCash | 20705 | 1 | — | 0280-samples-for-the-graphs.js |
| smallCash | 20705 | 1 | — | 0280-samples-for-the-graphs.js |
| saved | 20706 | 1 | — | 0280-samples-for-the-graphs.js |
| monthly | 20707 | 1 | — | 0280-samples-for-the-graphs.js |
| braked | 20708 | 1 | — | 0280-samples-for-the-graphs.js |
| dayHours | 20709 | 1 | — | 0280-samples-for-the-graphs.js |
| graphCards | 20746 | 13 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 20760 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 20761 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 20767 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 20791 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 20800 | 22 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 20835 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 20842 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 20845 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 20852 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 20870 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 20877 | 18 | — | 0290-3d-plot-1.js |
| keptLines | 20905 | 6 | — | 0290-3d-plot-1.js |
| hexRgb | 20911 | 1 | — | 0290-3d-plot-1.js |
| build3d | 20912 | 189 | — | 0290-3d-plot-1.js |
| zRange3d | 21102 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 21115 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 21165 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 21173 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 21189 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 21223 | 16 | — | 0290-3d-plot-1.js |
| realHost | 21241 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 21242 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 21249 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 21255 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 21267 | 5 | — | 0290-3d-plot-1.js |
| openReal | 21272 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 21287 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 21306 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 21327 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 21377 | 10 | — | 0290-3d-plot-1.js |
| labText | 21388 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 21391 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 21392 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 21403 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 21418 | 4 | — | 0290-3d-plot-1.js |
| startFill | 21423 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 21442 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 21457 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 21486 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 21488 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 21490 | 1 | — | 0290-3d-plot-1.js |
| digits | 21492 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 21502 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 21506 | 5 | — | 0290-3d-plot-1.js |
| digRound | 21513 | 29 | — | 0290-3d-plot-1.js |
| digText | 21543 | 8 | — | 0290-3d-plot-1.js |
| digPic | 21552 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 21554 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 21556 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 21560 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 21572 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 21652 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 21661 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 21677 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 21684 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 21857 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 21884 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 21913 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 21934 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 21946 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 21959 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 21972 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 22030 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 22033 | 12 | — | 0290-3d-plot-1.js |
| specRims | 22062 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 22140 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 22171 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 22212 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 22257 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 22264 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 22270 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 22279 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 22284 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 22290 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 22291 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 22292 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 22296 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 22297 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 22298 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 22306 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 22358 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 22382 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 22439 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 22469 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 22502 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 22526 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 22533 | 58 | — | 0300-3d-plot-2.js |
| smoothStep | 22592 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 22599 | 177 | — | 0300-3d-plot-2.js |
| matLook | 22810 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 22829 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 22872 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 22875 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 22876 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 22878 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 22882 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 22888 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 23003 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 23052 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 23072 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 23207 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 23220 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 23277 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 23398 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 23563 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 23606 | 196 | EXPT | 0310-3d-plot-3.js |
| startGrow | 23807 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 23828 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 23830 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 23841 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 23860 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 23891 | 1 | — | 0310-3d-plot-3.js |
| pp | 23893 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 23896 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 23903 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 23913 | 5 | — | 0310-3d-plot-3.js |
| earClip | 23920 | 32 | — | 0310-3d-plot-3.js |
| revolve | 23958 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 23998 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 24006 | 5 | — | 0310-3d-plot-3.js |
| extrude | 24013 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 24043 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 24045 | 5 | — | 0310-3d-plot-3.js |
| headPts | 24052 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 24069 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 24083 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 24158 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 24273 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 24343 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 24372 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 24425 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 24450 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 24509 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 24521 | 251 | — | 0310-3d-plot-3.js |
| modelData | 24773 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 24777 | 786 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 25564 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 25577 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 25598 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 25629 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 25849 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 25850 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 25852 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 25861 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 25862 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 25864 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 25867 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 25868 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 25874 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 25885 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 25886 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 25899 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 25932 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 25946 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 25966 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 25989 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 26013 | 17 | — | 0330-shapes-area-length-volume.js |
| carlsonG | 26033 | 16 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 26050 | 4 | — | 0330-shapes-area-length-volume.js |
| geoNumber | 26055 | 4 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 26061 | 12 | — | 0330-shapes-area-length-volume.js |
| ellipsePerimeterNum | 26075 | 1 | — | 0330-shapes-area-length-volume.js |
| thinEllipse | 26076 | 10 | — | 0330-shapes-area-length-volume.js |
| tankTop | 26093 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 26119 | 11 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 26133 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 26157 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 26170 | 24 | — | 0330-shapes-area-length-volume.js |
| openShapes | 26197 | 533 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 26740 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 26746 | 1 | — | 0340-solid-from-a-profile.js |
| pfRises | 26750 | 1 | — | 0340-solid-from-a-profile.js |
| pfDec | 26751 | 1 | — | 0340-solid-from-a-profile.js |
| pfFrom | 26752 | 5 | — | 0340-solid-from-a-profile.js |
| pfPoints | 26758 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 26777 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 26835 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 26839 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 26845 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 26853 | 13 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 26866 | 202 | — | 0340-solid-from-a-profile.js |
| openStlSheet | 27071 | 50 | sheetResolve | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 27128 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 27131 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 27134 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 27135 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 27136 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 27162 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 27169 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 27181 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 27190 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 27210 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 27233 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 27239 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 27243 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 27262 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 27300 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 27344 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 27378 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 27380 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 27381 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 27387 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 27389 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 27401 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 27414 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 27426 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 27437 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 27456 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 27469 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 27491 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 27498 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 27510 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 27515 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 27560 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 27588 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 27603 | 35 | — | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 27651 | 247 | — | 0370-volume-from-measured-values.js |
| showSphere | 27899 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 27924 | 14 | — | 0380-user-definitions.js |
| noteNames | 27939 | 10 | — | 0380-user-definitions.js |
| saveDefinition | 27958 | 8 | — | 0380-user-definitions.js |
| noArgument | 27967 | 1 | — | 0380-user-definitions.js |
| savedForm | 27969 | 5 | — | 0380-user-definitions.js |
| defineAgain | 27974 | 30 | — | 0380-user-definitions.js |
| renameDef | 28008 | 9 | — | 0380-user-definitions.js |
| keepSaved | 28019 | 5 | — | 0380-user-definitions.js |
| defsNow | 28057 | 4 | — | 0380-user-definitions.js |
| definitionBack | 28063 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 28079 | 1 | — | 0380-user-definitions.js |
| openDefs | 28080 | 154 | — | 0380-user-definitions.js |
| updateVarsBtn | 28235 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 28243 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 28262 | 9 | — | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 28290 | 1 | — | 0400-history-search-selection.js |
| foundLines | 28300 | 1 | — | 0400-history-search-selection.js |
| selectFound | 28301 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 28310 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 28321 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 28331 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 28375 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 28396 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 28408 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 28421 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 28434 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 28435 | 28 | — | 0400-history-search-selection.js |
| selKey | 28468 | 1 | — | 0400-history-search-selection.js |
| selJudge | 28469 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 28493 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 28518 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 28526 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 28555 | 6 | — | 0400-history-search-selection.js |
| sameUnit | 28562 | 12 | — | 0400-history-search-selection.js |
| numbersOf | 28576 | 15 | — | 0400-history-search-selection.js |
| selMore | 28591 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 28664 | 5 | — | 0400-history-search-selection.js |
| copySelected | 28669 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 28681 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 28682 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 28698 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 28707 | 24 | — | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 28737 | 12 | — | 0410-memory-keys.js |
| memDecimal | 28751 | 7 | — | 0410-memory-keys.js |
| showMemory | 28758 | 11 | — | 0410-memory-keys.js |
| memOp | 28775 | 18 | memory | 0410-memory-keys.js |
| unitNow | 28794 | 1 | — | 0410-memory-keys.js |
| memRecall | 28803 | 3 | — | 0410-memory-keys.js |
| memAdd | 28808 | 28 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS_231 | 28878 | 14 | — | 0420-what-is-new.js |
| NEWS_23 | 28892 | 17 | — | 0420-what-is-new.js |
| NEWS_221 | 28909 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 28914 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 28931 | 9 | — | 0420-what-is-new.js |
| newsOlder | 28941 | 5 | — | 0420-what-is-new.js |
| CARDS | 28948 | 7 | — | 0420-what-is-new.js |
| tryTextbook | 28956 | 5 | — | 0420-what-is-new.js |
| closeNews | 28963 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 28964 | 29 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 29008 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 29031 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 29032 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 29035 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 29046 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 29048 | 4 | — | 0430-display-digits-per-screen.js |
| deviceRegion | 29076 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 29082 | 7 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 29090 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 29095 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 29104 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 29154 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 29156 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 29172 | 6 | — | 0430-display-digits-per-screen.js |
| ruleDigits | 29182 | 7 | — | 0430-display-digits-per-screen.js |
| digitsMark | 29192 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| leastWhy | 29200 | 1 | — | 0430-display-digits-per-screen.js |
| fmtDigits | 29202 | 13 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 29223 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 29245 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 29263 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 29272 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 29289 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 29292 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 29298 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 29307 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 29317 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 29328 | 22 | — | 0430-display-digits-per-screen.js |
| roundedResult | 29353 | 4 | — | 0430-display-digits-per-screen.js |
| roundedSigns | 29357 | 5 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 29364 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 29385 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 29386 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 29400 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 29406 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 29412 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 29427 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 29531 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 29538 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 29566 | 4 | — | 0440-everyday-calculations.js |
| readBox | 29572 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 29581 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 29588 | 4 | — | 0440-everyday-calculations.js |
| monthsOf | 29595 | 1 | — | 0440-everyday-calculations.js |
| decOf | 29601 | 3 | — | 0440-everyday-calculations.js |
| decShown | 29606 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 29611 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 29612 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 29613 | 7 | — | 0440-everyday-calculations.js |
| numBox | 29622 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 29627 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 29638 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 29645 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 29669 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 29672 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 29689 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 29720 | 1 | — | 0440-everyday-calculations.js |
| taxRates | 29730 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 29735 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 29738 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 29741 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 29745 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 29756 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 29775 | 220 | — | 0440-everyday-calculations.js |
| showTable | 29997 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 30014 | 1 | — | 0440-everyday-calculations.js |
| csvText | 30016 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 30024 | 3 | — | 0440-everyday-calculations.js |
| linesOfCsv | 30028 | 7 | — | 0440-everyday-calculations.js |
| csvKeys | 30035 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 30044 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 30051 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 30058 | 14 | — | 0440-everyday-calculations.js |
| ROUNDING | 30081 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 30082 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 30086 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 30098 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 30112 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 30174 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 30207 | 79 | — | 0440-everyday-calculations.js |
| splitExact | 30294 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 30307 | 32 | — | 0440-everyday-calculations.js |
| fxOf | 30344 | 1 | — | 0440-everyday-calculations.js |
| fxMul | 30346 | 1 | — | 0440-everyday-calculations.js |
| fxPow | 30348 | 1 | — | 0440-everyday-calculations.js |
| fxRoot12 | 30351 | 6 | — | 0440-everyday-calculations.js |
| bigMoney | 30358 | 1 | — | 0440-everyday-calculations.js |
| grown | 30361 | 1 | — | 0440-everyday-calculations.js |
| openLoanTool | 30363 | 76 | — | 0440-everyday-calculations.js |
| yearLabel | 30442 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 30444 | 33 | — | 0440-everyday-calculations.js |
| investLine | 30483 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 30490 | 1 | — | 0445-everyday-calculations-2.js |
| money | 30492 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 30493 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 30495 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 30495 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 30497 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 30499 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 30502 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 30506 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 30506 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 30508 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 30509 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 30510 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 30512 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 30514 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 30527 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 30531 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 30532 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 30536 | 57 | — | 0445-everyday-calculations-2.js |
| buyLine | 30595 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 30605 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 30615 | 92 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 30713 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 30787 | 47 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 30836 | 76 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 30913 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 30957 | 10 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 30967 | 56 | — | 0445-everyday-calculations-2.js |
| eraOf | 31027 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 31034 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 31036 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 31056 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 31057 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 31058 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 31060 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 31063 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 31064 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 31110 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 31125 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 31129 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 31135 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 31141 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| CONV_KINDS | 31188 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 31204 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 31206 | 5 | — | 0460-statistics-1.js |
| statNum | 31212 | 12 | — | 0460-statistics-1.js |
| statNumAll | 31227 | 5 | — | 0460-statistics-1.js |
| statVal | 31236 | 4 | — | 0460-statistics-1.js |
| statPlain | 31248 | 3 | — | 0460-statistics-1.js |
| statTextTo | 31259 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 31271 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 31283 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 31296 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 31303 | 4 | — | 0460-statistics-1.js |
| statMedian | 31313 | 1 | — | 0460-statistics-1.js |
| statSum | 31317 | 5 | — | 0460-statistics-1.js |
| statOne | 31323 | 17 | — | 0460-statistics-1.js |
| allSame | 31343 | 1 | — | 0460-statistics-1.js |
| statLine | 31346 | 17 | — | 0460-statistics-1.js |
| statR2 | 31365 | 10 | — | 0460-statistics-1.js |
| statModels | 31376 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 31493 | 5 | — | 0460-statistics-1.js |
| noteAmount | 31507 | 1 | — | 0460-statistics-1.js |
| notePut | 31508 | 1 | — | 0460-statistics-1.js |
| noteSum | 31509 | 1 | — | 0460-statistics-1.js |
| cellPut | 31512 | 1 | — | 0460-statistics-1.js |
| cellSum | 31513 | 1 | — | 0460-statistics-1.js |
| noteExpand | 31514 | 21 | — | 0460-statistics-1.js |
| slipKey | 31563 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 31565 | 155 | — | 0460-statistics-1.js |
| importDecode | 31737 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 31755 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 31776 | 7 | — | 0460-statistics-1.js |
| importParse | 31784 | 33 | — | 0460-statistics-1.js |
| importFailText | 31817 | 12 | — | 0460-statistics-1.js |
| messageSheet | 31831 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 31846 | 74 | statImport | 0460-statistics-1.js |
| openImportFile | 31922 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 31946 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 31952 | 2 | — | 0460-statistics-1.js |
| noteWord | 31956 | 1 | — | 0460-statistics-1.js |
| noteUses | 31958 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 31972 | 685 | statImport | 0460-statistics-1.js |
| statLgamma | 32662 | 9 | — | 0470-statistics-2.js |
| DISTS | 32672 | 7 | — | 0470-statistics-2.js |
| distCheck | 32681 | 7 | — | 0470-statistics-2.js |
| distPdf | 32689 | 14 | — | 0470-statistics-2.js |
| distMoments | 32724 | 7 | — | 0470-statistics-2.js |
| distRange | 32731 | 8 | — | 0470-statistics-2.js |
| distExpr | 32745 | 14 | — | 0470-statistics-2.js |
| chisqQuantile | 32760 | 12 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 32780 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 32823 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 32851 | 15 | — | 0470-statistics-2.js |
| niceTicks | 32867 | 8 | — | 0470-statistics-2.js |
| tickNum | 32875 | 1 | — | 0470-statistics-2.js |
| binStep | 32879 | 10 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 32890 | 1 | — | 0470-statistics-2.js |
| fitLocked | 32892 | 1 | — | 0470-statistics-2.js |
| statsNow | 32898 | 1 | — | 0470-statistics-2.js |
| statsWith | 32905 | 7 | — | 0470-statistics-2.js |
| statOneDec | 32917 | 20 | — | 0470-statistics-2.js |
| statSqrt | 32940 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 32954 | 750 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| fuelAsk | 33708 | 4 | — | 0470-statistics-2.js |
| fuelQuot | 33714 | 5 | — | 0470-statistics-2.js |
| unitKind | 33732 | 1 | — | 0470-statistics-2.js |
| convUnits | 33735 | 1 | — | 0470-statistics-2.js |
| unitShort | 33737 | 1 | — | 0470-statistics-2.js |
| unitName | 33739 | 1 | — | 0470-statistics-2.js |
| unitMeasures | 33741 | 1 | — | 0470-statistics-2.js |
| unitKindName | 33742 | 1 | — | 0470-statistics-2.js |
| unitGroup | 33744 | 1 | — | 0470-statistics-2.js |
| unitBeside | 33746 | 4 | — | 0470-statistics-2.js |
| plainText | 33756 | 1 | — | 0470-statistics-2.js |
| currencyPlaces | 33758 | 6 | — | 0470-statistics-2.js |
| currencySign | 33765 | 6 | — | 0470-statistics-2.js |
| unitFlag | 33772 | 1 | — | 0470-statistics-2.js |
| usualUnits | 33774 | 2 | — | 0470-statistics-2.js |
| lastUnits | 33777 | 1 | — | 0470-statistics-2.js |
| unitParts | 33779 | 13 | — | 0470-statistics-2.js |
| unitWords | 33793 | 1 | — | 0470-statistics-2.js |
| unitFind | 33795 | 21 | — | 0470-statistics-2.js |
| pickUnit | 33817 | 33 | — | 0470-statistics-2.js |
| openConverter | 33852 | 5 | — | 0470-statistics-2.js |
| convertPane | 33864 | 6 | — | 0470-statistics-2.js |
| buildConverter | 33871 | 258 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 34335 | 1 | — | 0480-tools-1.js |
| toolMatches | 34336 | 6 | — | 0480-tools-1.js |
| toolTexts | 34347 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 34360 | 1 | — | 0480-tools-1.js |
| loadIT0 | 34369 | 4 | — | 0480-tools-1.js |
| toolMoment | 34378 | 1 | — | 0480-tools-1.js |
| toolCopy | 34379 | 1 | — | 0480-tools-1.js |
| toolKeep | 34380 | 1 | — | 0480-tools-1.js |
| toolMemo | 34382 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 34383 | 1 | — | 0480-tools-1.js |
| itApi | 34384 | 8 | — | 0480-tools-1.js |
| loadCAD | 34393 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 34399 | 4 | — | 0480-tools-1.js |
| cadApi | 34403 | 12 | — | 0480-tools-1.js |
| openCAD | 34415 | 4 | — | 0480-tools-1.js |
| pickCad | 34421 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 34446 | 8 | — | 0480-tools-1.js |
| cadArrived | 34454 | 26 | — | 0480-tools-1.js |
| loadAR | 34481 | 1 | — | 0480-tools-1.js |
| loadAR0 | 34484 | 4 | — | 0480-tools-1.js |
| arApi | 34490 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 34497 | 3 | — | 0480-tools-1.js |
| loadTech | 34503 | 4 | — | 0480-tools-1.js |
| jsonOf | 34507 | 1 | — | 0480-tools-1.js |
| techApi | 34508 | 23 | — | 0480-tools-1.js |
| openTech | 34531 | 3 | — | 0480-tools-1.js |
| openToolLine | 34535 | 1 | — | 0480-tools-1.js |
| itKindOf | 34540 | 17 | — | 0480-tools-1.js |
| itWork | 34557 | 4 | — | 0480-tools-1.js |
| itPreview | 34562 | 8 | — | 0480-tools-1.js |
| itCommit | 34571 | 13 | — | 0480-tools-1.js |
| updateItBand | 34587 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 34603 | 3 | — | 0480-tools-1.js |
| useTool | 34606 | 11 | — | 0480-tools-1.js |
| toolRow | 34617 | 5 | — | 0480-tools-1.js |
| openTools | 34622 | 57 | — | 0480-tools-1.js |
| PH_CATS | 34688 | 2 | — | 0480-tools-1.js |
| PV | 34691 | 23 | — | 0480-tools-1.js |
| PHYS | 34716 | 146 | — | 0480-tools-1.js |
| sigDigits | 34863 | 8 | — | 0480-tools-1.js |
| sigRound | 34875 | 17 | — | 0480-tools-1.js |
| unitShow | 34893 | 1 | — | 0480-tools-1.js |
| supNum | 34894 | 1 | — | 0480-tools-1.js |
| unitDim | 34897 | 8 | — | 0480-tools-1.js |
| closedExpr | 34908 | 1 | — | 0480-tools-1.js |
| physValue | 34909 | 16 | — | 0480-tools-1.js |
| physParse | 34926 | 6 | — | 0480-tools-1.js |
| physAsk | 34945 | 1 | — | 0480-tools-1.js |
| physGate | 34947 | 21 | — | 0480-tools-1.js |
| physSolve | 34968 | 52 | — | 0480-tools-1.js |
| openPhysicsTool | 35020 | 189 | — | 0480-tools-1.js |
| PR_UNITS | 35217 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 35218 | 1 | — | 0480-tools-1.js |
| prRng | 35221 | 5 | — | 0480-tools-1.js |
| prGcd | 35226 | 1 | — | 0480-tools-1.js |
| prQ | 35227 | 1 | — | 0480-tools-1.js |
| prQtext | 35228 | 1 | — | 0480-tools-1.js |
| prPoly | 35231 | 9 | — | 0480-tools-1.js |
| prMake | 35241 | 75 | — | 0480-tools-1.js |
| prSteps | 35317 | 1 | — | 0480-tools-1.js |
| prAsk | 35318 | 6 | — | 0480-tools-1.js |
| prAnswer | 35325 | 8 | — | 0480-tools-1.js |
| prParts | 35334 | 7 | — | 0480-tools-1.js |
| prJudge | 35342 | 23 | — | 0480-tools-1.js |
| prHint | 35366 | 11 | — | 0480-tools-1.js |
| prRedo | 35377 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 35378 | 1 | — | 0480-tools-1.js |
| prRedoDel | 35379 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 35383 | 2 | — | 0480-tools-1.js |
| prIsIT | 35385 | 1 | — | 0480-tools-1.js |
| prSub | 35386 | 1 | — | 0480-tools-1.js |
| prGroup4 | 35387 | 1 | — | 0480-tools-1.js |
| prMakeIT | 35388 | 76 | — | 0480-tools-1.js |
| prAskIT | 35464 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 35490 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 35502 | 18 | — | 0480-tools-1.js |
| prHintIT | 35521 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 35549 | 32 | — | 0480-tools-1.js |
| itGoName | 35697 | 6 | — | 0490-tools-2.js |
| itGo | 35703 | 4 | — | 0490-tools-2.js |
| itIndexInto | 35708 | 23 | — | 0490-tools-2.js |
| openITIndex | 35731 | 12 | — | 0490-tools-2.js |
| prPrintPage | 35745 | 13 | — | 0490-tools-2.js |
| prPrint | 35758 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 35768 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 35878 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 35962 | 1 | — | 0490-tools-2.js |
| cardOf | 35971 | 1 | — | 0490-tools-2.js |
| levelName | 35972 | 1 | — | 0490-tools-2.js |
| openLearn | 35973 | 30 | — | 0490-tools-2.js |
| cardGraph | 36004 | 37 | — | 0490-tools-2.js |
| cardExample | 36045 | 18 | — | 0490-tools-2.js |
| cardSection | 36063 | 1 | — | 0490-tools-2.js |
| symLearned | 36080 | 1 | — | 0490-tools-2.js |
| symDictInto | 36081 | 25 | — | 0490-tools-2.js |
| symExample | 36110 | 7 | — | 0490-tools-2.js |
| symSlider | 36118 | 28 | — | 0490-tools-2.js |
| openSymCard | 36147 | 25 | — | 0490-tools-2.js |
| openSymPractice | 36174 | 33 | — | 0490-tools-2.js |
| openCard | 36208 | 34 | — | 0490-tools-2.js |
| autoArgs | 36243 | 1 | — | 0490-tools-2.js |
| openAutoCard | 36244 | 27 | — | 0490-tools-2.js |
| keyWhere | 36275 | 8 | — | 0490-tools-2.js |
| howShown | 36283 | 1 | — | 0490-tools-2.js |
| howGo | 36284 | 1 | — | 0490-tools-2.js |
| howRow | 36285 | 9 | — | 0490-tools-2.js |
| cardForLine | 36295 | 24 | — | 0490-tools-2.js |
| cardKeys | 36320 | 1 | — | 0490-tools-2.js |
| cardHow | 36325 | 7 | — | 0490-tools-2.js |
| lsE | 36333 | 1 | — | 0490-tools-2.js |
| lsS | 36334 | 1 | — | 0490-tools-2.js |
| ownText | 36336 | 1 | — | 0490-tools-2.js |
| lessonFill | 36347 | 10 | — | 0490-tools-2.js |
| prHow | 36359 | 1 | — | 0490-tools-2.js |
| unitSheet | 36362 | 10 | — | 0490-tools-2.js |
| newestLine | 36375 | 1 | — | 0490-tools-2.js |
| openToolId | 36376 | 1 | — | 0490-tools-2.js |
| open3dTry | 36377 | 7 | — | 0490-tools-2.js |
| needLine | 36384 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 36385 | 36 | — | 0490-tools-2.js |
| openAppCard | 36421 | 9 | — | 0490-tools-2.js |
| ownFormulas | 36440 | 4 | — | 0490-tools-2.js |
| openAreaTool | 36445 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 36453 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 36465 | 8 | — | 0500-lists.js |
| openLists | 36473 | 6 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 36497 | 2 | — | 0510-result-actions.js |
| copyActs | 36499 | 1 | — | 0510-result-actions.js |
| valueSheet | 36500 | 6 | — | 0510-result-actions.js |
| resultSheet | 36514 | 11 | — | 0510-result-actions.js |
| shownToEngine | 36527 | 7 | — | 0510-result-actions.js |
| keepResult | 36542 | 8 | — | 0510-result-actions.js |
| keepResultLine | 36552 | 51 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 36728 | 208 | S, lastSaved | 0520-settings.js |
| settingsChanged | 36936 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| chipNeeded | 36978 | 1 | — | 0520-settings.js |
| updateChips | 36979 | 12 | — | 0520-settings.js |
| fitBar | 36999 | 6 | — | 0520-settings.js |
| fitEntry | 37024 | 27 | — | 0520-settings.js |
| fieldInSight | 37053 | 6 | — | 0520-settings.js |
| setPrecisionNow | 37063 | 10 | — | 0520-settings.js |
| precisionOther | 37074 | 6 | — | 0520-settings.js |
| cycle | 37080 | 7 | — | 0520-settings.js |
| quickNow | 37091 | 1 | — | 0520-settings.js |
| quickSheet | 37092 | 21 | sheetResolve | 0520-settings.js |
| setQuick | 37114 | 6 | — | 0520-settings.js |
| saveSettings | 37125 | 7 | lastSaved | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 37143 | 5 | — | 0530-about.js |
| shareApp | 37149 | 6 | — | 0530-about.js |
| sendFeedback | 37157 | 9 | — | 0530-about.js |
| openAbout | 37166 | 51 | — | 0530-about.js |
| loadLicenses | 37218 | 10 | — | 0530-about.js |
| openLicenses | 37228 | 25 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 37257 | 1 | — | 0540-pro.js |
| proPrompt | 37263 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 37300 | 5 | — | 0540-pro.js |
| openTerms | 37308 | 1 | — | 0540-pro.js |
| cautionLine | 37314 | 4 | — | 0540-pro.js |
| joinSentences | 37319 | 4 | — | 0540-pro.js |
| PRO_FIXED | 37324 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 37336 | 1 | — | 0540-pro.js |
| PRO_LINE | 37338 | 24 | — | 0540-pro.js |
| PRO_INFO | 37363 | 32 | — | 0540-pro.js |
| proFeatures | 37399 | 7 | — | 0540-pro.js |
| proIco | 37429 | 6 | — | 0540-pro.js |
| freeFeatures | 37436 | 6 | — | 0540-pro.js |
| openPro | 37442 | 7 | — | 0540-pro.js |
| proStrip | 37453 | 18 | — | 0540-pro.js |
| fillPro | 37471 | 78 | — | 0540-pro.js |
| buyPro | 37549 | 4 | — | 0540-pro.js |
| restorePro | 37553 | 5 | — | 0540-pro.js |
| proChanged | 37559 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 37575 | 30 | — | 0550-export.js |
| plainNumber | 37610 | 4 | — | 0550-export.js |
| clearHistImport | 37622 | 4 | histImport | 0550-export.js |
| importHistory | 37626 | 6 | histImport | 0550-export.js |
| csvContext | 37647 | 6 | — | 0550-export.js |
| readContext | 37653 | 13 | — | 0550-export.js |
| mapSnapshot | 37666 | 1 | — | 0550-export.js |
| fitFormOk | 37671 | 1 | — | 0550-export.js |
| histArith | 37672 | 1 | — | 0550-export.js |
| histValueOk | 37673 | 1 | — | 0550-export.js |
| saysExact | 37676 | 1 | — | 0550-export.js |
| keptValueOk | 37677 | 1 | — | 0550-export.js |
| histDec | 37685 | 1 | — | 0550-export.js |
| histKindCell | 37693 | 1 | — | 0550-export.js |
| histValueCell | 37701 | 1 | — | 0550-export.js |
| histSolFits | 37704 | 9 | — | 0550-export.js |
| histValueFits | 37716 | 21 | — | 0550-export.js |
| histToolFromFile | 37741 | 15 | — | 0550-export.js |
| exprForm | 37760 | 1 | — | 0550-export.js |
| histKeyExpr | 37761 | 1 | — | 0550-export.js |
| histFromComma | 37763 | 7 | — | 0550-export.js |
| histFromFile | 37774 | 6 | — | 0550-export.js |
| histExprFromFile | 37783 | 4 | — | 0550-export.js |
| histMinute | 37789 | 1 | — | 0550-export.js |
| histFileSame | 37802 | 23 | — | 0550-export.js |
| histAnswerKey | 37828 | 6 | — | 0550-export.js |
| histSameLine | 37837 | 2 | — | 0550-export.js |
| renumberRead | 37843 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 37858 | 6 | — | 0550-export.js |
| parseHistoryFile | 37865 | 98 | — | 0550-export.js |
| histCsvKey | 37988 | 1 | — | 0550-export.js |
| readHistoryFile | 37997 | 85 | histPinned | 0550-export.js |
| historyFileText | 38086 | 1 | — | 0550-export.js |
| exportHistory | 38089 | 18 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 38113 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 38118 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 38126 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 38136 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 38142 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 38151 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 38169 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 38199 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 38222 | 7 | — | 0560-quick-ways-into-the.js |
| saveText | 38234 | 11 | savingWhat | 0560-quick-ways-into-the.js |
| fileSaved | 38245 | 15 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 38283 | 7 | — | 0570-back-pause.js |
| resetKeys | 38294 | 5 | — | 0570-back-pause.js |
| resetSheet | 38299 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 38324 | 12 | — | 0570-back-pause.js |
| undoReady | 38338 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 38342 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 38344 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 38347 | 7 | — | 0570-back-pause.js |
| resetAll | 38354 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 38384 | 5 | — | 0570-back-pause.js |
| putBackDefs | 38393 | 23 | — | 0570-back-pause.js |
| defsOf | 38416 | 1 | — | 0570-back-pause.js |
| namesGone | 38418 | 10 | — | 0570-back-pause.js |
| putBackLater | 38431 | 7 | — | 0570-back-pause.js |
| lostSheet | 38440 | 10 | — | 0570-back-pause.js |
| resetUndo | 38450 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 38511 | 7 | — | 0570-back-pause.js |
| backupPartOf | 38520 | 4 | — | 0570-back-pause.js |
| plainObj | 38524 | 1 | — | 0570-back-pause.js |
| keptInner | 38526 | 1 | — | 0570-back-pause.js |
| nameOk | 38528 | 1 | — | 0570-back-pause.js |
| textOk | 38529 | 1 | — | 0570-back-pause.js |
| defVarOk | 38530 | 1 | — | 0570-back-pause.js |
| defFuncOk | 38531 | 1 | — | 0570-back-pause.js |
| symIdsOk | 38534 | 2 | — | 0570-back-pause.js |
| backupValue | 38537 | 57 | — | 0570-back-pause.js |
| backupCheck | 38597 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 38646 | 4 | — | 0570-back-pause.js |
| utf8Size | 38671 | 10 | — | 0570-back-pause.js |
| megabytes | 38681 | 1 | — | 0570-back-pause.js |
| groupedInt | 38682 | 1 | — | 0570-back-pause.js |
| backupOver | 38684 | 35 | — | 0570-back-pause.js |
| backupData | 38720 | 24 | — | 0570-back-pause.js |
| backupExport | 38744 | 31 | — | 0570-back-pause.js |
| backupSaved | 38776 | 12 | — | 0570-back-pause.js |
| backupImportPick | 38790 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 38808 | 13 | — | 0570-back-pause.js |
| backupArrived | 38822 | 7 | — | 0570-back-pause.js |
| backupSheet | 38830 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 38860 | 1 | — | 0570-back-pause.js |
| defineEach | 38862 | 13 | — | 0570-back-pause.js |
| backupApply | 38875 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 38926 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 38927 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 38960 | 3 | — | 0580-boot.js |
| activeSkin | 38963 | 1 | — | 0580-boot.js |
| skinFace | 38965 | 6 | — | 0580-boot.js |
| openSettingAt | 38972 | 8 | — | 0580-boot.js |
| openThemes | 38981 | 5 | — | 0580-boot.js |
| closeSkinTip | 38991 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 38992 | 21 | skinTip | 0580-boot.js |
| tellBars | 39016 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 39026 | 7 | — | 0580-boot.js |
| addKeyHint | 39034 | 4 | — | 0580-boot.js |
| syncKeyHints | 39038 | 6 | — | 0580-boot.js |
| fitKeyHints | 39046 | 13 | — | 0580-boot.js |
| applyTheme | 39060 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 39091 | 18 | ratesTime | 0580-boot.js |
| localizeStatic | 39116 | 19 | — | 0580-boot.js |
| chooseLanguage | 39138 | 5 | — | 0580-boot.js |
| langAutoLabel | 39144 | 5 | — | 0580-boot.js |
| langAutoNote | 39149 | 1 | — | 0580-boot.js |
| setLanguage | 39150 | 25 | — | 0580-boot.js |
| boot | 39199 | 29 | — | 0580-boot.js |
| startupMark | 39233 | 8 | — | 0580-boot.js |
| startEngine | 39241 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
